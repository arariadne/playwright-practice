const { test, expect } = require('@playwright/test');
const { signIn } = require('./helpers');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await signIn(page);
});

test('added task is still there after reload', async ({ page }) => {
  await page.getByLabel('New task').fill('Check release notes');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('listitem')).toHaveText(['Check release notes']);

  await page.reload(); // the screen can look right while nothing was saved
  await expect(page.getByRole('listitem')).toHaveText(['Check release notes']);
});

test('blank task is not added', async ({ page }) => {
  await page.getByLabel('New task').fill('   ');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('alert')).toHaveText('Enter a task name.');
  await expect(page.getByRole('listitem')).toHaveCount(0);
});

test('double click adds the task only once', async ({ page }) => {
  await page.getByLabel('New task').fill('Retest login');
  await page.getByRole('button', { name: 'Add' }).dblclick();
  await expect(page.getByRole('listitem')).toHaveCount(1);
});
