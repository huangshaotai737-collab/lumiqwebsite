import {expect, test} from '@playwright/test';

test('the comparison gives each product one linked row with its audience and purpose', async ({page}) => {
  await page.goto('/en/products');
  const table = page.locator('#all-products table');
  await expect(table.locator('thead th')).toHaveText(['Product', 'Who it’s for', 'What it does']);
  const rows = table.locator('tbody tr');
  await expect(rows).toHaveCount(6);
  const slugs = ['ola', 'ola-go', 'tablet', 'print', 'nest', 'friends'];
  for (const [index, slug] of slugs.entries()) {
    const row = rows.nth(index);
    await expect(row.locator('th a')).toHaveAttribute('href', `/en/products/${slug}`);
    for (const cell of await row.locator('td').all()) await expect(cell).toHaveText(/\S/);
  }
  await rows.last().getByRole('link').click();
  await expect(page).toHaveURL(/\/en\/products\/friends$/);
});

test('the comparison stays within the page on phone and tablet', async ({page}) => {
  for (const width of [390, 820]) {
    await page.setViewportSize({width, height: 900});
    await page.goto('/zh-hant/products#all-products');
    const table = page.locator('#all-products table');
    await expect(table.locator('tbody tr')).toHaveCount(6);
    const box = await table.boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
  }
});
