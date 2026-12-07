import { test, expect } from '@playwright/test';

test('the walk-in keeps its last video frame until the character leaves view', async ({page}) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1200);
  await page.goto('/zh-hant');
  await expect(page.locator('.lh-home')).toHaveAttribute('data-home-state', 'open');
  await page.locator('#films').scrollIntoViewIfNeeded();
  const host = page.locator('.lh-film-character');
  const video = host.locator('video');
  await expect(video).toHaveJSProperty('ended', true, {timeout: 25000});
  await video.evaluate(v => scrollBy({top: v.getBoundingClientRect().bottom - 16, behavior: 'instant'}));
  await expect(host).toHaveAttribute('data-visible', 'false');
  await expect(video).toBeInViewport();
  await expect(video).toHaveJSProperty('ended', true);
  await expect(host.locator('img')).toHaveCount(0);
  await expect(host).toHaveCSS('background-image', 'none');
});

test('one film at a time; switching stops the old film and wraps', async ({ page }) => {
  await page.goto('/en?films=1#films');
  const section = page.locator('.lh-films');
  await section.scrollIntoViewIfNeeded();
  const film = section.locator('.lh-film-card video, .lh-mobile-film-card video');
  await expect(film).toHaveCount(1);
  await expect(film).not.toHaveAttribute("controls");
  // Use the visible playback control once the responsive player owns its source.
  await expect(film.locator('source')).toHaveAttribute('src', /welcome-home/);
  await section.locator('button.lh-film-open:visible').click();
  await expect.poll(() => film.evaluate((video: HTMLVideoElement) => video.paused)).toBe(false);
  const old = await film.elementHandle();
  await section.getByRole('button', { name: 'Next film', exact: true }).click();
  await expect(film.locator('source')).toHaveAttribute('src', /worlds-together/);
  expect(await old!.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  await expect(film).toHaveCount(1);
  expect(await film.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  await section.getByRole('button', { name: 'Next film', exact: true }).click();
  await expect(film.locator('source')).toHaveAttribute('src', /everyday-companion/);
  await section.getByRole('button', { name: 'Next film', exact: true }).click();
  await expect(film.locator('source')).toHaveAttribute('src', /welcome-home/);
});
