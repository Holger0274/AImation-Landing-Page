// Regression tests run the actual route with mocked destinations. No network or database writes.
// Run: node --test scripts/lead-route.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const zod = require('zod');

const source = ts.transpileModule(
  readFileSync(resolve(__dirname, '../app/api/lead/route.ts'), 'utf8'),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } },
).outputText;

function loadRoute({ database = true, webhook, mail } = {}) {
  const calls = { database: 0, webhook: 0, emails: [] };
  const exports = {};
  vm.runInNewContext(source, {
    exports,
    require(name) {
      if (name === 'zod') return zod;
      if (name === 'resend') return { Resend: class {
        emails = { send: async payload => {
          calls.emails.push(payload);
          if (mail === 'throw') throw new Error('Offline');
          return mail;
        } };
      } };
      if (name === 'next/server') return { NextResponse: { json: (body, init) => ({ body, status: init.status }) } };
      if (name === '@/lib/supabase') return { createServerClient: () => ({ from: () => ({ insert: async row => {
        calls.database++;
        calls.row = row;
        if (database === 'throw') throw new Error('Database unavailable');
        return { error: database ? null : new Error('Insert failed') };
      } }) }) };
      throw new Error(`Unexpected dependency: ${name}`);
    },
    process: { env: {
      N8N_WEBHOOK_URL: webhook === undefined ? undefined : 'https://example.invalid/webhook',
      LEAD_RESEND_API_KEY: mail ? 'fake' : undefined,
      LEAD_FROM_EMAIL: mail ? 'website@example.invalid' : undefined,
    } },
    console: { log() {}, warn() {}, error() {} },
    AbortSignal,
    fetch: async () => {
      calls.webhook++;
      if (webhook === 'throw') throw new Error('Network unavailable');
      return { ok: webhook, status: webhook ? 200 : 500 };
    },
  });
  return { post: exports.POST, calls };
}

const lead = { name: 'Test Person', email: 'test@example.invalid', datenschutz: true };
const request = data => ({ json: async () => data, headers: { get: () => null } });

const accepted = { data: { id: 'test-id' }, error: null };
test('only the owner gets an email, even when storage fails', async () => {
  const { post, calls } = loadRoute({ database: 'throw', mail: accepted });
  const response = await post(request({
    ...lead, firma: 'Beispiel GmbH', telefon: '123', herausforderung: 'Prüfbericht',
    to: 'other@example.invalid', replyTo: 'other@example.invalid',
  }));
  assert.equal(response.status, 200);
  assert.equal(response.body.emailAccepted, true);
  assert.equal(calls.emails.length, 1);
  const [message] = calls.emails;
  assert.equal(message.from, 'website@example.invalid');
  assert.equal(message.to, 'info@aimation.de');
  assert.equal(message.replyTo, lead.email);
  assert.equal(message.html, undefined);
  for (const value of [lead.name, lead.email, 'Beispiel GmbH', '123', 'Prüfbericht']) {
    assert.ok(message.text.includes(value));
  }
});

for (const mail of [undefined, 'throw', { error: { message: 'Rejected' } }, { data: {} }]) {
  test(`storage alone never confirms an email: ${JSON.stringify(mail)}`, async () => {
    const { post, calls } = loadRoute({ mail });
    const response = await post(request(lead));
    assert.equal(response.body.emailAccepted, false);
    assert.equal(response.body.success, true);
    assert.equal(calls.emails.length, mail ? 1 : 0);
  });
}

for (const [scenario, fields] of [
  ['omitted', {}],
  ['empty', { firma: '', unternehmensgroesse: '', herausforderung: '', telefon: '' }],
  ['only company provided', { firma: 'Beispiel GmbH' }],
  ['filled', { firma: 'Beispiel GmbH', unternehmensgroesse: '10-50', herausforderung: 'Prüfberichte', telefon: '123' }],
]) {
  test(`lead matches NOT NULL columns with optional fields ${scenario}`, async () => {
    const { post, calls } = loadRoute();
    const response = await post(request({ ...lead, ...fields }));
    assert.equal(response.status, 200);
    for (const key of ['firma', 'unternehmensgroesse', 'herausforderung']) {
      assert.equal(calls.row[key], fields[key] ?? '', key);
    }
    assert.equal(calls.row.telefon, fields.telefon || null);
  });
}

for (const [name, options, status] of [
  ['database receipt without webhook', { database: true }, 200],
  ['no destination accepted lead', { database: false }, 503],
  ['database throws without webhook', { database: 'throw' }, 503],
  ['webhook receipt despite database failure', { database: false, webhook: true }, 200],
  ['both destinations fail', { database: false, webhook: false }, 503],
  ['network failure and database failure', { database: false, webhook: 'throw' }, 503],
  ['database receipt despite webhook failure', { database: true, webhook: false }, 200],
  ['database receipt despite network failure', { database: true, webhook: 'throw' }, 200],
]) {
  test(name, async () => {
    const { post } = loadRoute(options);
    const response = await post(request(lead));
    assert.equal(response.status, status);
    assert.equal(response.body.success, status === 200);
  });
}

for (const data of [{ ...lead, datenschutz: false }, { ...lead, name: '  ' }, { ...lead, email: 'invalid' }]) {
  test(`reject invalid input before delivery: ${JSON.stringify(data)}`, async () => {
    const { post, calls } = loadRoute({ webhook: true, mail: accepted });
    const response = await post(request(data));
    assert.equal(response.status, 400);
    assert.deepEqual(calls, { database: 0, webhook: 0, emails: [] });
  });
}
