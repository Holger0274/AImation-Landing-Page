import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { createServerClient } from '@/lib/supabase';

// Validation schema matching the form
// Nur Name, E-Mail, Datenschutz sind Pflicht, siehe
// aimation-website-specs/2026-07-18_spec-05-formulare-rechner.md Punkt 1.
const leadSchema = z.object({
  name: z.string().trim().min(1).max(200).regex(/^[^\r\n]+$/),
  email: z.string().trim().email().max(254),
  firma: z.string().max(200).optional(),
  unternehmensgroesse: z.string().max(60).optional(),
  telefon: z.string().max(60).optional(),
  herausforderung: z.string().max(500).optional(),
  datenschutz: z.literal(true),
});

type Lead = z.infer<typeof leadSchema>;

async function notifyOwner(lead: Lead) {
  const key = process.env.LEAD_RESEND_API_KEY;
  const from = process.env.LEAD_FROM_EMAIL;
  if (!key || !from) {
    console.error('Lead email is not configured');
    return false;
  }

  try {
    const { data, error } = await new Resend(key).emails.send({
      from,
      to: 'info@aimation.de',
      replyTo: lead.email,
      subject: 'Anfrage zum Erstgespräch bei AImation',
      text: [
        lead.name,
        lead.email,
        lead.firma && `Firma: ${lead.firma}`,
        lead.unternehmensgroesse && `Unternehmensgröße: ${lead.unternehmensgroesse}`,
        lead.telefon && `Telefon: ${lead.telefon}`,
        lead.herausforderung && `\n${lead.herausforderung}`,
      ].filter(Boolean).join('\n'),
    });
    if (!error && data?.id) return true;
    console.error('Lead email rejected by provider');
  } catch {
    console.error('Lead email provider unavailable');
  }
  return false;
}

async function saveLead(lead: Lead, vorname: string, nachname: string) {
  try {
    const { error } = await createServerClient().from('leads').insert({
      vorname,
      nachname,
      email: lead.email,
      // Im Formular freiwillig, in leads weiterhin TEXT NOT NULL.
      firma: lead.firma ?? '',
      unternehmensgroesse: lead.unternehmensgroesse ?? '',
      herausforderung: lead.herausforderung ?? '',
      telefon: lead.telefon || null,
      datenschutz_zugestimmt: lead.datenschutz,
    });
    if (!error) return true;
    // Die Fehlerdetails können den gesamten Datensatz enthalten.
    console.error('Supabase insert error:', error.code);
  } catch {
    console.error('Lead database unavailable');
  }
  return false;
}

async function forwardLead(lead: Lead, vorname: string, nachname: string, request: Request) {
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) return false;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...lead,
        vorname,
        nachname,
        timestamp: new Date().toISOString(),
        source: 'landing-page-form',
        ip: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) console.error('n8n webhook failed with status', response.status);
    return response.ok;
  } catch {
    console.error('n8n webhook could not be reached');
    return false;
  }
}

export async function POST(request: Request) {
  const result = leadSchema.safeParse(await request.json().catch(() => null));
  if (!result.success) {
    return NextResponse.json({ success: false, error: 'Validierungsfehler' }, { status: 400 });
  }

  const lead = result.data;
  const [vorname, ...rest] = lead.name.split(/\s+/);
  const nachname = rest.join(' ');
  // Die E-Mail geht sofort raus, unabhängig von Datenbank und Webhook.
  const [emailAccepted, saved, forwarded] = await Promise.all([
    notifyOwner(lead),
    saveLead(lead, vorname, nachname),
    forwardLead(lead, vorname, nachname, request),
  ]);

  const success = emailAccepted || saved || forwarded;
  return NextResponse.json({ success, emailAccepted }, { status: success ? 200 : 503 });
}

export const dynamic = 'force-dynamic';
