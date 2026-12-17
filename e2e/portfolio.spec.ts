import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'small-mobile', width: 320, height: 568 },
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
] as const;

test.describe('Portfolio Live E2E & Responsive QA', () => {
  for (const vp of VIEWPORTS) {
    test(`renders without console errors or horizontal overflow on ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(err.message));

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.addInitScript(() => {
        window.sessionStorage.setItem('preloader_seen', '1');
      });
      await page.goto('');

      await expect(page.locator('h1')).toBeVisible();

      const overflowCollapsed = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflowCollapsed, `Horizontal overflow on ${vp.name} (collapsed)`).toBeLessThanOrEqual(0);

      // Verify navbar elements stay strictly inside viewport width.
      const navOverflow = await page.evaluate(() => {
        const vw = window.innerWidth;
        const selectors = ['#nav-logo', '#lang-toggle-btn', '#cmd-trigger-btn', '#theme-toggle-btn'];
        if (vw < 900) selectors.push('#hamburger-btn');
        return selectors.filter((sel) => {
          const el = document.querySelector<HTMLElement>(sel);
          if (!el) return true;
          const r = el.getBoundingClientRect();
          return r.width === 0 || r.right > vw + 0.5 || r.left < -0.5;
        });
      });
      expect(navOverflow, `Navbar clipping on ${vp.name}`).toEqual([]);

      // Expand all case studies (including architecture diagrams) and re-check overflow.
      await page.getByRole('button', { name: /expand all/i }).click();
      await expect(page.locator('.arch-diagram').first()).toBeVisible();

      const overflowExpanded = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflowExpanded, `Horizontal overflow on ${vp.name} (expanded)`).toBeLessThanOrEqual(0);

      // Scroll through page so lazy-loaded gallery images load and decode cleanly.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(350);
      await page.evaluate(() => window.scrollTo(0, 0));

      const brokenImages = await page.evaluate(() =>
        Array.from(document.querySelectorAll('img'))
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.alt || img.src)
      );
      expect(brokenImages).toEqual([]);
      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }

  test('executes full interactive user journeys without regressions', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.addInitScript(() => {
      window.sessionStorage.setItem('preloader_seen', '1');
    });
    await page.goto('');

    // 1. Mobile drawer open + Escape close
    const hamburger = page.getByRole('button', { name: 'Menu', exact: true });
    await hamburger.click();
    await expect(page.locator('#mobile-menu')).toHaveClass(/is-open/);
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-menu')).not.toHaveClass(/is-open/);

    // 2. Language toggle + URL sync + Theme toggle
    await page.getByRole('button', { name: /switch language/i }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'id');
    expect(page.url()).toContain('lang=id');
    await page.getByRole('button', { name: /switch language/i }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('button', { name: /toggle theme/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // 3. Collapsible Case Study 01 expand + diagram + collapse visibility check
    const card01 = page.locator('#case-list .case-card').first();
    await card01.scrollIntoViewIfNeeded();
    const toggleBtn = card01.locator('.case-toggle-btn');
    await expect(toggleBtn).toHaveText(/read breakdown/i);
    await toggleBtn.click();
    await expect(card01).toHaveAttribute('data-expanded', 'true');
    await expect(toggleBtn).toHaveText(/hide breakdown/i);
    await expect(card01.locator('.arch-diagram')).toBeVisible();

    await toggleBtn.click();
    await expect(card01).toHaveAttribute('data-expanded', 'false');
    await expect(card01).toBeVisible();
    const cardOpacity = await card01.evaluate((el) => getComputedStyle(el).opacity);
    expect(cardOpacity).toBe('1');

    // 4. Command Palette Ctrl+K case study search jump
    await page.keyboard.press('Control+k');
    const cmdDialog = page.locator('#cmd-backdrop');
    await expect(cmdDialog).toHaveClass(/open/);
    const cmdInput = page.getByPlaceholder('Type a command or search a section');
    await cmdInput.fill('Quality Gate');
    await expect(cmdDialog.locator('.cmd-item')).toHaveCount(1);
    await cmdInput.press('Enter');
    await expect(cmdDialog).not.toHaveClass(/open/);
    await expect(page.locator('#case-card-quality-gate')).toHaveAttribute('data-expanded', 'true');

    // 5. CV Modal fits short mobile viewport cleanly
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole('button', { name: /download cv/i }).first().click();
    const cvDialog = page.getByRole('dialog', { name: 'Select CV Track' });
    await expect(cvDialog).toHaveClass(/open/);
    const modalBox = await cvDialog.locator('.cv-modal').boundingBox();
    expect(modalBox).not.toBeNull();
    expect((modalBox?.y ?? 0) + (modalBox?.height ?? 0)).toBeLessThanOrEqual(812);
    await page.keyboard.press('Escape');

    // 6. Lightbox preview open + Escape close
    const expPreview = page.locator('#experience .doc-thumb-btn').first();
    await expPreview.scrollIntoViewIfNeeded();
    await expPreview.click();
    const lightbox = page.locator('#lightbox-modal');
    await expect(lightbox).toHaveClass(/open/);
    await expect(lightbox).toHaveAttribute('aria-hidden', 'false');
    await page.keyboard.press('Escape');
    await expect(lightbox).not.toHaveClass(/open/);
    await expect(lightbox).toHaveAttribute('aria-hidden', 'true');
  });
});
