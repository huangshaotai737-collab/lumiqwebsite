import {expect, test} from '@playwright/test';

test('public metadata names the exhibition domain in all three languages', async ({page, request}) => {
  const origin = 'https://www.lumiq.studio';
  for (const locale of ['en', 'zh-hant', 'ja']) {
    for (const path of ['', '/products/friends']) {
      await page.goto(`/${locale}${path}`);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `${origin}/${locale}${path}`);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${origin}/${locale}${path}`);
      await expect(page.locator('link[hreflang="zh-Hant"]')).toHaveAttribute('href', `${origin}/zh-hant${path}`);
      await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', `${origin}/en${path}`);
    }
  }
  expect(await (await request.get('/robots.txt')).text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
  expect(await (await request.get('/sitemap.xml')).text()).toContain(`${origin}/ja/products/friends`);
});

test('a guest sees the member entry without an expired-link message', async ({page}) => {
  await page.goto('/en/members');
  await expect(page.locator('.members-panel')).toContainText('Sign in or create a verified account');
  await expect(page.locator('.members-panel')).not.toContainText(/expired|already been used/i);
  await page.locator('.members-panel a[href="/en/login"]').click();
  await expect(page.getByLabel('Email', {exact: true})).toBeVisible();
  await page.goto('/auth/callback?locale=en');
  await expect(page).toHaveURL(/\/en\/login\?error=expired/);
  await expect(page.getByRole('status').filter({hasText: /expired/i})).toBeVisible();
});

test('a closed checkout keeps the cart editable and displays the product name', async ({page}) => {
  await page.route('**/api/orders/availability', route => route.fulfill({json: {}}));
  await page.goto('/en/products/nest');
  const button = page.locator('[data-cart-add="nest"]').first();
  await expect(button).toHaveText(/Add to cart/i);
  await button.click();
  const cart = page.getByRole('dialog');
  const productName = (await cart.locator('.cart-product-name').innerText()).trim();
  await expect(cart.getByRole('link', {name: 'Checkout'})).toHaveCount(0);
  await expect(cart.getByRole('button', {name: /increase/i})).toBeEnabled();
  await page.goto('/en/checkout');
  await expect(page.locator('.orders-card li').first()).toContainText(productName);
  await expect(page.locator('.orders-card li').first()).not.toContainText(/\bnest\b|SKU/);
});

test('an orderable item still reaches checkout through the product and cart', async ({page}) => {
  await page.route('**/api/orders/availability', route => route.fulfill({json: {nest: 'USD'}}));
  await page.goto('/en/products/nest');
  const button = page.locator('[data-cart-add="nest"]').first();
  await expect(button).toHaveText(/buy now/i);
  await button.click();
  await page.getByRole('dialog').getByRole('link', {name:'Checkout'}).click();
  await expect(page).toHaveURL(/\/en\/checkout$/);
});
