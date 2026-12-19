import { test, expect } from '@playwright/test';

for (const en of [false, true]) {
  test.describe(en ? 'Engineering EN' : 'Engineering DE', () => {
    test.beforeEach(async ({ page }) => {
      await page.route('**/api/lead', route => route.abort());
      await page.goto(en ? '/en' : '/');
      await expect(page.locator('#w01intro')).toHaveClass(/enhanced/);
      await expect(page.locator('#title')).toHaveText(en ? 'We help you develop products faster.' : 'Wir machen Ihre Entwicklung schneller.');
      await expect(page.locator('#trialOverlay')).toContainText(en ? '25 minutes' : '25 Minuten');
      await expect(page.locator('#trialOverlay')).toContainText(en ? 'before review' : 'vor der Prüfung');
      await expect(page.locator('#caption')).toContainText(en ? 'CAD in 4 minutes' : 'CAD in 4 Minuten');
      await expect(page.locator('#caption')).toContainText(en ? 'Drawing in 21 minutes' : 'Zeichnung in 21 Minuten');
      await expect(page.locator('#w01intro')).not.toContainText(/FreeCAD/i);
      await expect(page.locator('h1')).toHaveText(en ? 'AI in product engineering' : 'KI in der technischen Produktentwicklung');
    });

    test('Direkt nach der Story kommt das Gründerporträt ohne weitere Testberichte und Rechner', async ({ page }) => {
      const firstSection = page.locator('#main-content > div:has(> #w01intro) + #holger-peschke');
      await expect(firstSection.locator('figure img')).toHaveAttribute('alt', /Holger Peschke/);
      await expect(page.locator('#holger-peschke + #praxisbeispiele')).toHaveCount(1);
      await expect(page.locator('#praxisbeispiele article, #wellentest, #cad-system, #bridge, #zeitwert, #jahrespotenzial')).toHaveCount(0);
      await expect(page.locator('#to-costs')).toBeHidden();
    });

    test('Direktlinks zeigen Schraubdom, Störausgang und Kontakt A2', async ({ page }) => {
      const base = en ? '/en' : '/';
      await page.goto(base + '#schraubdom');
      await expect(page.locator('#regelA')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#macroView')).toHaveAttribute('opacity', '1.000');
      await page.goto(base + '#stoermeldung');
      await expect(page.locator('#pcbLabel')).toContainText('Q1');
      await expect(page.locator('#signalDetail')).toHaveAttribute('href', /engineering.*webp/);
      await page.goto(base + '#kontakt-a2');
      await expect(page.locator('#pcbLabel')).toContainText('A2');
      await expect(page.locator('#pcbTarget')).toHaveAttribute('r', '15.5');
      await expect(page.locator('#w01intro')).not.toContainText(/Magnet|Hall switch|Hall-Schalter/);
    });

    test('14 Kapitel, Gehäuse, Werksnorm und A17', async ({ page }) => {
      const steps = page.locator('#w01intro .flow button');
      await expect(steps).toHaveCount(14);
      for (let i = 0; i < 14; i++) {
        if (i) await page.locator('#next').click();
        await expect(steps.nth(i)).toHaveAttribute('aria-current', 'step');
        await expect(page.locator('#title')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
        await expect(page.locator('#trialOverlay')).toHaveAttribute('opacity', i === 0 ? '1.000' : '0.000');
        if (i === 1) {
          await expect(page.locator('#title')).toHaveText(en ? 'From sketch to part.' : 'Von der Skizze zum Bauteil.');
          await expect(page.locator('#summary')).toContainText(en ? '4 minutes' : '4 Minuten');
          await expect(page.locator('#summary')).toContainText(en ? 'editable CAD model' : 'bearbeitbares CAD-Modell');
          await expect(page.locator('#caption')).toContainText(en ? 'who has access' : 'wer Zugriff hat');
        }
        if (i === 2) {
          await expect(page.locator('#title')).toHaveText(en ? 'CAD in 4 minutes.' : 'CAD in 4 Minuten.');
          await expect(page.locator('#summary')).toContainText(en ? 'CAD system' : 'CAD-System');
          await expect(page.locator('#summary')).not.toContainText(/FreeCAD/i);
        }
        if (i === 3) {
          await expect(page.locator('#title')).toHaveText(en ? 'Drawing in 21 minutes.' : 'Zeichnung in 21 Minuten.');
          await expect(page.locator('#summary')).toContainText(en ? 'all views, five sections and four detail views' : 'allen Ansichten, fünf Schnitten und vier Detailansichten');
          await expect(page.locator('#summary')).toContainText(en ? 'dimensions and tolerances' : 'Maße und Toleranzen');
          await expect(page.locator('#caption')).toContainText(en ? 'Original A2 sheet' : 'Originalzeichnung A2');
          await expect(page.locator('#marks')).toHaveAttribute('opacity', '1.000');
          await expect(page.locator('#folio .a2-final')).toBeVisible();
          await expect(page.locator('#folio .a2-piece')).toHaveCount(11);
          await page.locator('.jump .open').click();
          await expect(page.locator('#a2-print img')).toBeVisible();
          await expect.poll(() => page.locator('#a2-print img').evaluate(img => (img as HTMLImageElement).naturalWidth)).toBe(3000);
          await page.locator('.a2-zoom').click();
          await expect(page.locator('#a2-print')).toHaveClass(/zoomed/);
          await page.locator('.a2-zoom').click();
          await expect(page.locator('#drawing')).toContainText(en ? 'complete A2 drawing' : 'vollständige A2-Zeichnung');
          await page.keyboard.press('Escape');
        }
        if (i === 4) await expect(page.locator('#title')).toContainText(en ? 'first cut' : 'Span');
        if (i === 6) {
          await expect(page.locator('#to-costs')).toBeVisible();
          await expect(page.locator('#to-costs')).toHaveAttribute('href', (en ? '/en' : '') + '/wirtschaftlichkeit#zeitpotenzial');
          await expect(page.locator('#talk')).toHaveAttribute('aria-haspopup', 'dialog');
          await expect(page.locator('#summary')).toContainText(en ? '€62,500' : '62.500 €');
          const comparison = page.locator('#winLayer');
          await expect(comparison).toHaveAttribute('opacity', '1.000');
          await expect(comparison).toContainText(en ? 'Nearly 6½ hours' : 'Knapp 6½ Stunden');
          await expect(comparison).toContainText(en ? '€625' : '625 €');
          await expect(page.locator('#announce')).toContainText(en ? '20 minutes' : '20 Minuten');
        }
        if (i === 13) {
          await expect(page.locator('#pilot-link')).toHaveAttribute('href', '#prozess');
          await expect(page.locator('#pilot-link')).toBeVisible();
          await expect(page.locator('.jump .open')).toBeHidden();
          await expect(page.locator('#toWerk')).toBeHidden();
        }
        if (i === 9) await expect(page.locator('#statusTag')).toContainText(en ? 'Release for tooling' : 'Freigabe für den Werkzeugbau');
        if (i === 7) {
          await expect(page.locator('#caption')).toContainText('CAD');
          await page.locator('#toolOpen').click();
          await expect(page.locator('#moldDetail')).toBeVisible();
          for (let j = 0; j < 4; j++) {
            await page.locator('#toolSelect' + j).click();
            await expect(page.locator('#shot' + j)).toBeVisible();
          }
          await page.keyboard.press('Escape');
        }
        if (i === 9) {
          await expect(page.locator('#electronicsStudio')).toBeVisible();
          await expect(page.locator('#lens')).toHaveAttribute('opacity', '1.000');
          await expect(page.locator('#bossDetail')).toHaveAttribute('opacity', '1.000');
          await page.locator('#regelB').click();
          await expect(page.locator('#inspection')).toHaveAttribute('transform', /translate\(-555\.58 -495\.71\)/);
          await expect(page.locator('#modellB')).toHaveAttribute('opacity', '1');
          await expect(page.locator('#macroB')).toHaveAttribute('opacity', '1');
          await expect(page.locator('#macroB')).toHaveAttribute('href', /engineering.*webp/);
          await expect(page.locator('#wgResult')).toContainText(en ? 'Short by 0.30 mm' : 'Es fehlen 0,30 mm');
          await page.locator('#talk').click();
          await expect(page.locator('#wgBolt')).toContainText('DELTA PT® 40');
          await expect(page.locator('#wgPilot')).toHaveText(en ? '3.20 mm' : '3,20 mm');
          await expect(page.locator('#wgDia')).toHaveText(en ? '8.00 mm' : '8,00 mm');
          await expect(page.locator('#wgMeasure')).toContainText(en ? '4.90 mm' : '4,90 mm');
          for (let k = 0; k < 6; k++) await page.locator('#wgShift').press('ArrowLeft');
          await expect(page.locator('#wgFeedback')).toContainText(en ? 'meets the rule' : 'Vorgabe ist eingehalten');
          await page.locator('#wgDefault').click();
          await expect(page.locator('#wgFeedback')).toContainText(en ? 'Short by 0.30 mm' : 'fehlen 0,30 mm');
          await page.keyboard.press('Escape');
          await page.locator('#regelA').click();
          await expect(page.locator('#wgResult')).toContainText(en ? '5.70 mm' : '5,70 mm');
          await expect(page.locator('#wgBolt')).toContainText('DELTA PT® 30');
          await expect(page.locator('#wgPilot')).toHaveText(en ? '2.40 mm' : '2,40 mm');
          await expect(page.locator('#inspection')).toHaveAttribute('transform', /translate\(-555\.58 -495\.71\)/);
          await expect(page.locator('#modellA')).toHaveAttribute('opacity', '1');
          await expect(page.locator('#macroA')).toHaveAttribute('opacity', '1');
        }
        if (i === 11 || i === 12) {
          await expect(page.locator('#lens')).toHaveAttribute('opacity', '1.000');
          await expect(page.locator('#pcbDetail')).toHaveAttribute('opacity', '1.000');
          await expect(page.locator('#pcbLabel')).toContainText(i === 11 ? 'Q1' : 'X1');
          await expect(page.locator(i === 11 ? '#driveNet' : '#connectorNet')).toHaveAttribute('stroke-dashoffset', '0');
        }
        if (i === 10) {
          await expect(page.locator('#lens')).toHaveAttribute('opacity', '0.000');
          await page.locator('#talk').click();
          await page.locator('#v1').click();
          await expect(page.locator('#reqLine')).toContainText(en ? 'opens' : 'öffnet');
          await page.locator('#v2').click();
          await expect(page.locator('#reqLine')).toContainText(en ? 'report' : 'meldet');
          await expect(page.locator('#aSys')).toContainText(en ? 'mating connector' : 'Gegenkontakt');
          await expect(page.locator('#signal')).toContainText('Q1');
          await expect(page.locator('#lineLevel')).toHaveText('A2 · HIGH');
          await page.locator('#fault').click();
          await expect(page.locator('#lineLevel')).toHaveText('A2 · LOW');
          await expect(page.locator('#fault')).toHaveAttribute('aria-pressed', 'true');
          await page.locator('#normal').click();
          await expect(page.locator('#lineLevel')).toHaveText('A2 · HIGH');
          await page.locator('#v1').click();
          await expect(page.locator('#signal')).toBeHidden();
          await expect(page.locator('#aPcb')).toContainText('A2');
          await page.locator('#v2').click();
          await expect(page.locator('#aTest')).toContainText(en ? 'broken wire' : 'Leitungsbruch');
          await page.keyboard.press('Escape');
        }
      }
      await page.locator('#talk').click();
      await expect(page.getByRole('dialog').locator('#email')).toBeVisible();
    });

    test('Beim Zurückscrollen erscheinen dieselbe Welle und die gemessene Zeit', async ({ page }) => {
      test.skip(!await page.evaluate(() => matchMedia(
        '(min-width:901px) and (min-height:621px) and (prefers-reduced-motion:no-preference)'
      ).matches), 'Nur die Desktop-Ansicht wird per Scrollen gesteuert.');
      const overlay = page.locator('#trialOverlay');
      const shaft = page.locator('#spin');
      const initial = await shaft.getAttribute('href');
      const scrollTo = (progress: number) => page.locator('#track').evaluate((track, value) => {
        const height = track.querySelector<HTMLElement>('.stage')!.offsetHeight;
        window.scrollTo({ top: value * (track.getBoundingClientRect().height - height), behavior: 'instant' });
      }, progress);
      await scrollTo(.05);
      await expect(overlay).toHaveAttribute('opacity', '1.000');
      await expect(shaft).not.toHaveAttribute('href', initial!);
      await scrollTo(.16);
      await expect(overlay).toHaveAttribute('opacity', '0.000');
      await expect(page.locator('#title')).toContainText(en ? 'sketch' : 'Skizze');
      await scrollTo(0);
      await expect(shaft).toHaveAttribute('href', initial!);
      await expect(overlay).toHaveAttribute('opacity', '1.000');
    });

    test('Frühere Rechnerlinks führen zur separaten Wirtschaftlichkeitsseite', async ({ page }) => {
      const prefix = en ? '/en' : '';
      await page.goto(prefix + '/#jahrespotenzial');
      await expect(page).toHaveURL(new RegExp(prefix + '/wirtschaftlichkeit#zeitpotenzial$'));
      await expect(page.locator('#zeitpotenzial')).toBeVisible();
    });
  });
}
