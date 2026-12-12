import {expect, test} from "@playwright/test";

test.use({contextOptions: {reducedMotion: "reduce"}});

for (const locale of ["zh-hant", "en", "ja"]) {
  for (const product of ["ola", "ola-go", "tablet", "print", "nest"]) {
    test(`${locale} / ${product} keeps the title and purchase button reachable`, async ({page, isMobile}) => {
      const widths = isMobile ? [320, 360, 390, 430, 820] : [601, 768, 820, 960, 1024, 1200, 1440, 1920];
      await page.goto(`/${locale}/products/${product}`, {waitUntil:"domcontentloaded"});
      const buy = page.locator(`main button[data-cart-add="${product}"]`).first();
      await expect(buy).toBeEnabled();
      await page.evaluate(() => document.fonts.ready);
      for (const width of widths) {
        await page.setViewportSize({width, height: width === 820 ? 1180 : 960});
        await expect.poll(async () => page.evaluate(id => {
          const title = document.querySelector("main h1")!;
          const range = document.createRange();
          range.selectNodeContents(title);
          const button = document.querySelector(`main button[data-cart-add="${id}"]`)!;
          return [range.getBoundingClientRect(), button.getBoundingClientRect()]
            .every(rect => rect.width > 1 && rect.left >= -1 && rect.right <= innerWidth + 1);
        }, product), {message: `${width}px title and checkout button`}).toBe(true);
      }
      if (isMobile) await buy.tap();
      else await buy.click();
      await expect(page.locator(`#lumiq-cart [data-cart-product="${product}"]`)).toBeVisible();
    });
  }

  test(`${locale} / Tablet FAQ target stays below the fixed navigation`, async ({page, isMobile}) => {
    await page.setViewportSize({width: isMobile ? 390 : 601, height: 844});
    await page.goto(`/${locale}/products/tablet`);
    await page.locator('main a[href*="faq#"]').click();
    await expect(page).toHaveURL(/\/faq#faq-question-9$/);
    const target = page.locator("#faq-question-9");
    await expect(target).toBeInViewport();
    await expect.poll(() => target.evaluate(el => {
      const r = el.getBoundingClientRect();
      return r.top > 70 && el.contains(document.elementFromPoint(r.left + 15, r.top + r.height / 2));
    })).toBe(true);
    await target.click();
    await expect(target).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#faq-answer-9")).toContainText("ImagiMe");
  });
}
