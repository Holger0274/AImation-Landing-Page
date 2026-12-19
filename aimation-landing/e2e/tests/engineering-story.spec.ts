import { test, expect } from '@playwright/test';

for (const en of [false, true]) {
  test.describe(en ? 'Engineering EN' : 'Engineering DE', () => {
    test.beforeEach(async ({ page }) => {
      await page.route('**/api/lead', route => route.abort());
      await page.goto(en ? '/en' : '/');
      await expect(page.locator('#w01intro')).toHaveClass(/enhanced/);
      await expect(page.locator('h1')).toHaveText(en ? 'AI in product engineering' : 'KI in der technischen Produktentwicklung');
    });

    test('14 Kapitel, Gehäuse, Werksnorm und A17', async ({ page }) => {
      const steps = page.locator('#w01intro .flow button');
      await expect(steps).toHaveCount(14);
      for (let i = 0; i < 14; i++) {
        if (i) await page.locator('#next').click();
        await expect(steps.nth(i)).toHaveAttribute('aria-current', 'step');
        await expect(page.locator('#title')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
        if (i === 7) {
          await page.locator('#toolOpen').click();
          await expect(page.locator('#moldDetail')).toBeVisible();
          for (let j = 0; j < 4; j++) {
            await page.locator('#toolSelect' + j).click();
            await expect(page.locator('#shot' + j)).toBeVisible();
          }
          await page.keyboard.press('Escape');
        }
        if (i === 9) {
          await page.locator('#regelB').click();
          await expect(page.locator('#modellB')).toHaveAttribute('opacity', '1');
          await page.locator('#regelA').click();
          await expect(page.locator('#modellA')).toHaveAttribute('opacity', '1');
        }
        if (i === 10) {
          await page.locator('#talk').click();
          await page.locator('#v1').click();
          await expect(page.locator('#reqLine')).toContainText(en ? 'opens' : 'öffnet');
          await page.locator('#v2').click();
          await expect(page.locator('#reqLine')).toContainText(en ? 'report' : 'meldet');
          await page.keyboard.press('Escape');
        }
      }
      await page.locator('#talk').click();
      await expect(page.getByRole('dialog').locator('#email')).toBeVisible();
    });

    test('Rechner mit eigenen Werten und reduzierter Bewegung', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await expect(page.locator('#watch')).toBeHidden();
      await page.locator('#bridge a[href="#zeitwert"]').click();
      await expect(page.locator('#zeitwert summary')).toBeFocused();
      await page.locator('#yearly').fill('10');
      await page.locator('#rate').fill('100');
      await expect(page.locator('#capacity')).toContainText('63 h');
      await expect(page.locator('#capacity')).toContainText(en ? '6,300.00' : '6.300,00');
      await page.locator('#zeitwert .calcreset').click();
      await expect(page.locator('#yearly')).toHaveValue('1');
      await expect(page.locator('#rate')).toHaveValue('');
    });
  });
}
