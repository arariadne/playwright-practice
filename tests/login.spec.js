const { test, expect } = require('@playwright/test');
const { signIn } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('valid user can sign in', async ({ page }) => {
  await signIn(page);
  await expect(page.getByRole('heading', { name: 'My tasks' })).toBeVisible();
});

test('wrong password is rejected', async ({ page }) => {
  await signIn(page, 'wrong-password');
  await expect(page.getByRole('alert')).toHaveText('Wrong email or password.');
  await expect(page.getByRole('heading', { name: 'My tasks' })).toBeHidden();
});

test('empty fields show a message', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('alert')).toHaveText('Enter your email and password.');
});

test('server error shows a friendly message', async ({ page }) => {
  // Fake a failing server to test a case that is hard to trigger by hand.
  await page.route('**/api/login', (route) => route.fulfill({ status: 500 }));
  await signIn(page);
  await expect(page.getByRole('alert')).toHaveText('Something went wrong. Please try again.');
});

test('signed-out user stays signed out after reload', async ({ page }) => {
  await signIn(page);
  await page.getByRole('button', { name: 'Sign out' }).click();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'My tasks' })).toBeHidden();
});
