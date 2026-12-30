import { expect, test } from '@playwright/test';

test('login, add exact backpack to cart, verify cart, and logout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html$/);

  await page.getByRole('button', {
    name: 'Add to cart',
    exact: true,
  }).and(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).click();

  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart\.html$/);

  const cartItems = page.locator('[data-test="inventory-item"]');
  await expect(cartItems).toHaveCount(1);
  await expect(cartItems.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
});
