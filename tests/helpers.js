async function signIn(page, password = 'Passw0rd!') {
  await page.getByLabel('Email').fill('qa@example.com');
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
}

module.exports = { signIn };
