import { test } from '@playwright/test';



test('test_sebas', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('locked_out_user');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="error"]').click();
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('');
  await page.locator('[data-test="username"]').press('CapsLock');
  await page.waitForTimeout(4000);
  await page.locator('[data-test="username"]').fill('S');
  await page.locator('[data-test="username"]').press('CapsLock');
  await page.locator('[data-test="username"]').fill('');
  await page.locator('[data-test="username"]').press('CapsLock');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="username"]').press('CapsLock');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.waitForTimeout(3000);
  await page.locator('[data-test="login-button"]').click();
  await page.getByText('$29.99').click();
  await page.waitForTimeout(3000);
  await page.locator('[data-test="item-4-title-link"]').click();
  await page.locator('[data-test="back-to-products"]').click();
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  await page.waitForTimeout(3000);
  await page.getByText('$7.99').click();
  await page.waitForTimeout(3000);
  await page.getByText('$49.99').click();
  await page.waitForTimeout(3000);
  await page.locator('div').filter({ hasText: 'Swag Labs' }).nth(5).click();
  await page.getByText('Swag Labs').click();
  
});

//test('sebas test case 1', async ({ page }) => {
//   const pagina = {
//    page: 'https://www.mercadolibre.com.ar/',
//    
//  };
//  await page.goto(pagina.page);
//  await page.locator('//*[@id="cb1-edit"]').fill('hidrolavadora')
//  await page.keyboard.press('Enter')
//  await page.waitForTimeout(8000);
//
//});
