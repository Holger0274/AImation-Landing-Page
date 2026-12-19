import { test, expect, type Page } from '@playwright/test';

const dialog = (page: Page) => page.getByRole('dialog');
const submit = (page: Page) => dialog(page).locator('button[type="submit"]');
const hero = (page: Page) => page.locator('#w01intro #talk');

test.beforeEach(async ({ page }) => {
  // No test should submit a real lead, even on a remote test deployment.
  await page.route('**/api/lead', route => route.abort());
  await page.goto('/');
  await expect(page.locator('#w01intro')).toHaveClass(/enhanced/);
  await hero(page).click();
  await expect(dialog(page)).toBeVisible();
});

async function fillRequired(page: Page) {
  await dialog(page).locator('#name').fill('Test Person');
  await dialog(page).locator('#email').fill('test@example.invalid');
  await dialog(page).getByRole('checkbox').check();
}

for (const method of ['close button', 'overlay', 'Escape']) {
  test(`close with ${method} and return focus`, async ({ page, hasTouch }) => {
    if (method === 'Escape') await page.keyboard.press('Escape');
    else if (method === 'overlay') {
      const overlay = page.locator('div.fixed.inset-0[data-state="open"]');
      const position = { x: 8, y: 20 };
      if (hasTouch) await overlay.tap({ position });
      else await overlay.click({ position });
    }
    else await dialog(page).getByRole('button', { name: 'Schließen' }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(hero(page)).toBeFocused();
  });
}

test('required fields, consent and inline validation', async ({ page }) => {
  await submit(page).click();
  await expect(dialog(page).getByRole('alert')).toHaveCount(3);
  await fillRequired(page);
  await dialog(page).locator('#name').fill('   ');
  await dialog(page).locator('#email').fill('test@invalid');
  await dialog(page).getByRole('checkbox').uncheck();
  await submit(page).click();
  await expect(dialog(page).getByRole('alert')).toHaveCount(3);
});

test('labels, keyboard focus and optional message length', async ({ page }) => {
  await dialog(page).locator('summary').click();
  for (const id of ['name', 'email', 'firma', 'telefon', 'unternehmensgroesse', 'herausforderung', 'datenschutz']) {
    await expect(dialog(page).locator('#' + id)).toHaveAccessibleName(/.+/);
  }
  const message = dialog(page).locator('#herausforderung');
  await message.fill('a'.repeat(501));
  await expect(message).toHaveValue('a'.repeat(500));
  await submit(page).focus();
  await page.keyboard.press('Tab');
  await expect(dialog(page).getByRole('button', { name: 'Schließen' })).toBeFocused();
});

for (const optional of [false, true]) {
  test(`email request stays on the page, optional details: ${optional}`, async ({ page }) => {
    const url = page.url();
    let release!: () => void;
    const pending = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/api/lead', async route => {
      await pending;
      await route.fulfill({ json: { success: true, emailAccepted: true } });
    });
    await fillRequired(page);
    if (optional) {
      await dialog(page).locator('#herausforderung').fill('CAD');
      await dialog(page).locator('summary').click();
      await dialog(page).locator('#firma').fill('Beispiel GmbH');
      await dialog(page).locator('#unternehmensgroesse').selectOption('10-50');
      await dialog(page).locator('#telefon').fill('123');
    }
    const sent = page.waitForRequest('**/api/lead');
    await submit(page).click();
    const data = (await sent).postDataJSON();
    await expect(submit(page)).toBeDisabled();
    release();
    expect(data).toMatchObject({ name: 'Test Person', email: 'test@example.invalid', datenschutz: true });
    if (optional) expect(data).toMatchObject({ firma: 'Beispiel GmbH', telefon: '123', unternehmensgroesse: '10-50', herausforderung: 'CAD' });
    await expect(dialog(page).getByRole('status')).toContainText('Vielen Dank für Ihre Anfrage');
    await expect(page).toHaveURL(url);
    await expect(submit(page)).toHaveCount(0);
    await page.keyboard.press('Escape');
    await hero(page).click();
    await expect(dialog(page).locator('#name')).toHaveValue('');
  });
}

for (const saved of [false, true]) {
  test(`no email confirmation if delivery fails, saved: ${saved}`, async ({ page }) => {
    await page.route('**/api/lead', route => route.fulfill({
      status: saved ? 200 : 503, json: { success: saved, emailAccepted: false },
    }));
    await fillRequired(page);
    await submit(page).click();
    await expect(dialog(page).locator('a[href="mailto:info@aimation.de"]')).toBeVisible();
    if (saved) await expect(dialog(page).getByRole('status')).toContainText('Ihre Anfrage ist eingegangen');
    else {
      await expect(dialog(page).getByRole('alert')).toBeVisible();
      await expect(dialog(page).locator('#name')).toHaveValue('Test Person');
    }
  });
}

test('header and final CTA open the same form', async ({ page }) => {
  await page.keyboard.press('Escape');
  await page.locator('#kontakt .engineering-button').click();
  await expect(submit(page)).toBeVisible();
  await page.keyboard.press('Escape');
  const menu = page.locator('button[aria-controls="mobile-navigation"]');
  if (await menu.isVisible()) await menu.click();
  await page.locator('header a[href="#kontakt"]:visible').last().click();
  await expect(submit(page)).toBeVisible();
});
