import { test, expect } from '@playwright/test';
import users from '../users.json' with { type: 'json' };

const user = users[0];

test('edits an existing bug from the board', async ({ page }) => {
  const originalTitle = `Playwright edit test ${Date.now()}`;
  const updatedTitle = `${originalTitle} updated`;

  await page.goto('/login');
  await page.fill('#username', user.username);
  await page.fill('#password', user.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/board$/);

  await page.getByRole('button', { name: 'New Bug' }).click();
  const createDialog = page.getByRole('dialog', { name: 'Create bug' });
  await expect(createDialog).toBeVisible();
  await createDialog.locator('#bug-title').fill(originalTitle);
  await createDialog.locator('#bug-severity').selectOption('high');
  await createDialog.locator('#bug-owner').fill(user.username);
  await createDialog.locator('#bug-description').fill('Created for the edit test.');
  await createDialog.getByRole('button', { name: 'Save' }).click();

  const bugRow = page
    .locator('table[aria-label="Bugs"] tbody tr')
    .filter({ hasText: originalTitle });
  await expect(bugRow).toBeVisible();
  await bugRow.click();

  const editDialog = page.getByRole('dialog', { name: /Edit bug #/ });
  await expect(editDialog).toBeVisible();
  await editDialog.locator('#edit-bug-title').fill(updatedTitle);
  await editDialog.getByRole('button', { name: 'Save' }).click();

  await expect(editDialog).toBeHidden();
  await expect(
    page
      .locator('table[aria-label="Bugs"] tbody tr')
      .filter({ hasText: updatedTitle })
  ).toBeVisible();
});
