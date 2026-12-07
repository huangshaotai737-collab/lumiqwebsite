import { expect, test } from "@playwright/test";

for (const viewport of [{width: 1280, height: 650}, {width: 390, height: 844}]) {
  test(`brand story navigation keeps the playing film inside its frame at ${viewport.width}px`, async ({page}) => {
    await page.setViewportSize(viewport);
    await page.goto("/zh-hant");
    await expect(page.locator(".lh-home")).toHaveAttribute("data-home-state", "open");
    if (viewport.width < 768) {
      const menu = page.locator(".site-mobile-trigger");
      await menu.click();
      await expect(menu).toHaveAttribute("aria-expanded", "true");
    }
    await page.locator('.site-nav a[href$="/story"]:visible').first().click();
    await expect(page).toHaveURL(/\/zh-hant\/story$/);

    const frame = page.locator("#brand-film");
    const video = frame.locator("video");
    await expect(video).toHaveJSProperty("paused", true);
    const before = await frame.boundingBox();
    await frame.getByRole("button").click();
    await expect.poll(() => video.evaluate(v => (v as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
    const playing = await video.boundingBox();
    expect(playing!.height).toBeLessThan(viewport.height * .66);
    expect(Math.abs(before!.height - playing!.height)).toBeLessThanOrEqual(3);
    expect(Math.abs(before!.width - playing!.width)).toBeLessThanOrEqual(3);
    await expect(video).toHaveJSProperty("playsInline", true);
    expect(await page.evaluate(() => Boolean(document.fullscreenElement))).toBe(false);
  });
}

test("brand story paragraphs form two undivided columns on wide screens", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");

  for (const locale of ["en", "zh-hant", "ja"]) {
    for (const width of [900, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${locale}/story`, { waitUntil: "domcontentloaded" });
      const paragraphs = page.locator(".story-origin-copy > p");
      await expect(paragraphs).toHaveCount(2);

      const [left, right] = await Promise.all([
        paragraphs.nth(0).boundingBox(),
        paragraphs.nth(1).boundingBox(),
      ]);
      expect(left).not.toBeNull();
      expect(right).not.toBeNull();
      expect(Math.abs(left!.y - right!.y)).toBeLessThanOrEqual(2);
      expect(right!.x - (left!.x + left!.width)).toBeGreaterThanOrEqual(32);
      expect(right!.x + right!.width).toBeLessThanOrEqual(width);

      const style = await page.locator(".story-origin-copy").evaluate((el) => {
        const css = getComputedStyle(el);
        return { columns: css.gridTemplateColumns.split(" ").length, border: css.borderLeftWidth };
      });
      expect(style.columns).toBe(2);
      expect(style.border).toBe("0px");
    }
  }
});

test("brand story stacks on phones while the next section has no hairline", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  await page.setViewportSize({ width: 375, height: 740 });
  await page.goto("/en/story", { waitUntil: "domcontentloaded" });

  const paragraphs = page.locator(".story-origin-copy > p");
  const first = await paragraphs.nth(0).boundingBox();
  const second = await paragraphs.nth(1).boundingBox();
  expect(second!.y).toBeGreaterThan(first!.y + first!.height);

  const borders = await page.evaluate(() => {
    const principles = getComputedStyle(document.querySelector(".story-principles")!);
    const titleRule = getComputedStyle(document.querySelector(".story-section-label")!, "::after");
    return {
      top: principles.borderTopWidth,
      bottom: principles.borderBottomWidth,
      titleRule: titleRule.height,
    };
  });
  expect(borders).toEqual({ top: "0px", bottom: "0px", titleRule: "1px" });
});
