import {expect, test} from '@playwright/test';

test('Ola, OlaGo and Orb retain their product sections after the five demonstrations are withdrawn', async ({page}) => {
  await page.goto('/zh-hant/products/ola');
  await expect(page.locator('main h1')).toHaveText('讓陪伴，有了真實的模樣');
  await expect(page.locator('#design')).toBeAttached();
  await expect(page.locator('#ola-character-preview')).toHaveCount(0);

  await page.goto('/zh-hant/products/ola-go');
  await expect(page.locator('#olago-scenes')).toBeAttached();
  await expect(page.locator('#olago-voice-note, #olago-carry')).toHaveCount(0);

  await page.goto('/zh-hant/products/nest');
  await expect(page.locator('#orb-photo-frame, #orb-check-in')).toHaveCount(0);
  await expect(page.locator('#orb-gallery [data-carousel-card=recipes] .orb-scene-overlay image').first()).toHaveAttribute('href', /orb-ui-20261102\/cook.webp$/);
});
