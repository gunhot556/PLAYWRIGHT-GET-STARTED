import {test,expect} from '@playwright/test';

test('Login Page Successfully', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // --- valid Username Password ---
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();

  // --- เช็ค Home Page --- 
  await page.getByRole('link', { name: 'Home' }).click();
  await page.screenshot({ path: 'screenshot11.png'});
  await expect(page.getByRole('heading', { name: 'Hello' })).toBeVisible();

});


test('Login Page invalid! Username and Password', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  
  // --- Invalid Username ---
  await page.getByRole('textbox', { name: 'Username' }).fill('123');
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  await page.getByRole('button', { name: 'Submit' }).click();
  // --- Invalid Username screenshot1 ---
  await page.screenshot({ path: 'screenshot12.png'});
  await expect(page.locator('#error')).toContainText('Your username is invalid!');

  
  // --- เคลียร์ฟอร์มก่อนเริ่มรอบที่สอง ---
  await page.getByRole('textbox', { name: 'Username' }).fill('');
  await page.getByRole('textbox', { name: 'Password' }).fill('');

 
  // --- Invalid Password ---
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByRole('textbox', { name: 'Password' }).fill('123');
  await page.getByRole('button', { name: 'Submit' }).click();
   // --- Invalid Password screenshot2 ---
  await page.screenshot({ path: 'screenshot13.png'});
  await expect(page.locator('#error')).toContainText('Your password is invalid!');

});