import { expect, test } from '@playwright/test';
import { scenarios } from '../../lib/data/workshop-plans';
import { workshops, workshopPath } from '../../lib/data/workshops';

for (const lang of ['de', 'en'] as const) {
  const prefix = lang === 'en' ? '/en' : '';
  test(`Inhouse workshops and enquiry forms (${lang})`, async ({ page }) => {
    test.setTimeout(90000);
    await page.route('**/api/lead', route => route.abort());
    await page.goto(prefix || '/');
    const main = page.locator('main');
    const fits = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await fits();
    const regional = prefix + '/ki-beratung-bamberg';
    await main.locator(`a[href="${regional}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(regional + '$'));
    await expect(main.locator('h1')).toContainText('Bamberg');
    await fits();
    await expect(main.locator('header a[href*="/schulungen/"]')).toHaveCount(workshops.length);
    const region = main.locator('#schulungen-in-franken');
    await expect(region.locator('dl dt')).toHaveCount(3);
    await expect(region).toContainText('Coburg');
    await expect(region).toContainText('Schweinfurt');
    await expect(region).toContainText('Nürnberg');
    const training = prefix + '/ki-schulungen-mittelstand';
    await expect(region.locator('a[href*="#praxisfall"]')).toHaveAttribute('href', training + '#praxisfall');
    await main.locator(`a[href="${training}"]`).first().click();
    await expect(main.locator('#kurse a[href*="/schulungen/"]')).toHaveCount(workshops.length);
    await fits();
    await expect(main.locator('#vorgehen li')).toHaveCount(3);
    await expect(main.locator('#vorgehen')).toContainText('Interviews');
    const courses = main.locator('#kurse a[href*="/schulungen/"]');
    await expect(courses.first()).toBeInViewport();
    if (page.viewportSize()!.width >= 1024) await expect(courses.last()).toBeInViewport();
    for (const [index, workshop] of workshops.entries()) {
      await expect(courses.nth(index)).toContainText(workshop[lang].name);
      await expect(courses.nth(index)).toHaveAttribute('href', prefix + workshopPath(workshop.slug));
    }
    await expect(main.locator('img[src*="ki-schulung-interview"]')).toHaveCount(0);
    const example = main.locator('#praxisfall');
    const tabs = example.locator('button[aria-pressed]');
    await expect(tabs).toHaveCount(3);
    await tabs.nth(1).click();
    await expect(example.locator('dl')).toContainText('09:14');
    await tabs.nth(2).click();
    await expect(example.locator('dl')).toContainText(lang === 'de' ? 'Ben · Freitag' : 'Ben · Friday');
    const dialog = page.getByRole('dialog');
    await page.waitForLoadState('load');
    const jump = main.locator('a[href="#kurse"]');
    if (await jump.isVisible()) await jump.click();
    async function checkSample() {
      const sample = main.locator('#lernprobe');
      const choices = sample.getByRole('button', { pressed: false });
      await expect(sample).not.toContainText(/Welcher Baustein|Which building block/);
      await choices.nth(1).click();
      await expect(sample.getByRole('status')).toContainText(lang === 'de' ? 'Wir prüfen' : 'We will check');
      await sample.getByRole('button', { name: /Antwort vom Lager|Read the warehouse/ }).click();
      await expect(sample.locator('figure strong')).toHaveCount(2);
      await choices.first().click();
      await expect(sample.getByRole('status')).toContainText(lang === 'de' ? 'Teillieferung' : 'split delivery');
      await sample.getByRole('button', { name: /Noch einmal|Try again/ }).click();
      await expect(choices).toHaveCount(2);
    }
    await checkSample();
    await main.locator('a[href="#programm"]').click();
    const planner = main.locator('#programm');
    await expect(planner.locator('a[href*="#schulungen-in-franken"]')).toHaveAttribute('href', regional + '#schulungen-in-franken');
    const tasks = planner.locator('input[name="workshop-task"]');
    const levels = planner.locator('input[name="workshop-level"]');
    await expect(tasks).toHaveCount(scenarios.length);
    await expect(levels).toHaveCount(3);
    const pickTask = async (index: number) => {
      const picker = planner.locator('select');
      if (await picker.isVisible()) await picker.selectOption({ index });
      else await tasks.nth(index).check();
    };
    const paths = new Set<string>();
    for (let i = 0; i < await tasks.count(); i++) {
      await pickTask(i);
      const exercises = new Set<string>();
      for (const level of await levels.all()) {
        await level.check();
        const course = planner.locator('h3 a');
        const href = await course.getAttribute('href');
        paths.add(href!);
        const exercise = await planner.locator('[aria-live] p').innerText();
        exercises.add(exercise);
        expect(exercise.length + (await course.innerText()).length).toBeLessThan(350);
        await fits();
      }
      expect(exercises.size).toBe(3);
    }
    expect(paths).toEqual(new Set(workshops.map(item => prefix + workshopPath(item.slug))));
    await pickTask(scenarios.findIndex(item => item.course === 'ki-technische-produktentwicklung'));
    await levels.nth(1).check();
    const title = await planner.locator('h3 a').innerText();
    await planner.locator('button').click();
    const draft = await dialog.locator('textarea').inputValue();
    expect(draft).toContain(title.trim());
    expect(draft).toContain(await planner.locator('[aria-live] p').innerText());
    expect(draft).toContain(lang === 'de' ? 'Gemischtes Team' : 'Mixed team');
    expect(draft.length).toBeLessThan(500);
    await dialog.locator('textarea').fill('Test');
    await expect(dialog.locator('textarea')).toHaveValue('Test');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await main.locator('#kurse button').click();
    await expect(dialog.locator('textarea')).toHaveValue('');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    for (const workshop of workshops) {
      const path = prefix + workshopPath(workshop.slug);
      await page.goto(path);
      await expect(main.locator('h1')).toBeVisible();
      const switcher = main.locator('header nav details');
      await switcher.locator('summary').click();
      await expect(switcher.locator('ol a')).toHaveCount(workshops.length);
      await expect(switcher.locator('ol a[aria-current="page"]')).toHaveAttribute('href', path);
      await fits();
      await switcher.locator('summary').click();
      const film = main.locator('header [data-playing]');
      await expect(film.locator('svg[role="img"]')).toBeVisible();
      await expect(film.locator('button')).toBeVisible();
      if (['microsoft-365-copilot','copilot-fortgeschrittene'].includes(workshop.slug)) {
        for (const app of ['Outlook', 'Teams', 'Excel', 'PowerPoint']) await expect(main.locator('#kurs-copilot')).toContainText(app);
      }
      if (workshop.slug === 'ki-von-anfang-an') {
        await expect(main.locator('#einblick a')).toHaveAttribute('href', prefix + '/schulungen/eu-ai-act-datenschutz');
      }
      if (workshop.slug === 'copilot-fortgeschrittene') await expect(main.locator('#excel figure')).toBeVisible();
      if (workshop.slug === 'microsoft-365-copilot') {
        await checkSample();
      } else if (workshop.slug === 'ki-von-anfang-an') {
        const sample = main.locator('#ausprobieren');
        await main.locator('a[href="#ausprobieren"]').click();
        await expect(sample.locator('h2')).toBeInViewport();
        async function expectSketch(name: string) {
          const image = sample.locator(`[data-sketch="${name}"] img`);
          await expect(image).toBeVisible();
          await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
        }
        await expectSketch('question');
        const options = sample.getByRole('checkbox');
        const feedback = sample.getByRole('status');
        const check = sample.getByRole('button', { name: /Auswahl prüfen|Check my choice/ });
        await expect(options).toHaveCount(4);
        await expect(main.locator('header a[href="#kontakt"]')).toHaveClass(/engineering-button/);
        await check.click();
        await expect(feedback).toContainText(/Tipp|hint/);
        await options.nth(1).check();
        await check.click();
        await expect(feedback).toContainText(/Handynummer|number/);
        await options.nth(2).check();
        await check.click();
        await expect(feedback).toContainText(/beide|both/);
        await options.nth(1).uncheck();
        await check.click();
        await expect(feedback).toContainText(/Einkaufspreis|purchase price/);
        await options.nth(2).uncheck();
        await options.first().check();
        await options.last().check();
        await check.click();
        await expect(sample.locator('h2')).toBeFocused();
        await expectSketch('review');
        await sample.getByRole('button', { name: /Den Rückruf|The call/ }).click();
        await expect(feedback).toContainText(/Dienstag|Tuesday/);
        await fits();
        await sample.getByRole('button', { name: /Den Besuch|The Tuesday/ }).press('Enter');
        await expect(sample).toContainText(/Dienstag wäre möglich|Tuesday may be possible/);
        await expectSketch('target');
        await page.keyboard.press('Tab');
        await expect(sample.getByRole('button', { name: /Von vorn|Start again/ })).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(sample.getByRole('checkbox', { checked: true })).toHaveCount(0);
        await expect(options).toHaveCount(4);
      } else {
        const choices = main.locator('aside button[aria-pressed]');
        await expect(choices).toHaveCount(2);
        await choices.first().click();
        const feedback = main.locator('aside [role="status"]');
        const first = await feedback.innerText();
        expect(first.length).toBeGreaterThan(15);
        await choices.last().click();
        await expect(feedback).not.toHaveText(first);
        await main.locator('aside details summary').click();
        await expect(main.locator('aside details p')).toBeVisible();
        if (['ki-technische-produktentwicklung', 'copilot-studio-agenten', 'ki-workflows-automatisieren'].includes(workshop.slug)) {
          await expect(main.locator('aside figure')).toBeVisible();
        }
      }
      await fits();
      await main.locator('a[href="#kontakt"]').first().click();
      await expect(dialog.locator('textarea')).toHaveValue(new RegExp(workshop[lang].name));
      await dialog.locator('textarea').fill('Test');
      await dialog.locator('[type="submit"]').scrollIntoViewIfNeeded();
      await expect(dialog.locator('[type="submit"]')).toBeInViewport();
      expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
    }
  });
}
