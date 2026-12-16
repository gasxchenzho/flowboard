import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('seed board renders three columns', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Flowboard' })).toBeVisible();
  for (const name of ['待办', '进行中', '已完成']) {
    await expect(page.getByRole('region', { name })).toBeVisible();
  }
});

test('quick add, drag to done, and persist across reload', async ({ page }) => {
  await page.getByLabel('新任务').fill('端到端任务 #e2e !high');
  await page.getByLabel('新任务').press('Enter');

  const todo = page.getByRole('region', { name: '待办' });
  const done = page.getByRole('region', { name: '已完成' });
  const card = todo.getByTestId('task-card').filter({ hasText: '端到端任务' });
  await expect(card).toBeVisible();

  await card.dragTo(done);
  await expect(done.getByText('端到端任务')).toBeVisible();

  await page.reload();
  await expect(page.getByRole('region', { name: '已完成' }).getByText('端到端任务')).toBeVisible();
});

test('stats page reflects the board', async ({ page }) => {
  await page.getByRole('link', { name: '统计' }).click();
  await expect(page).toHaveURL(/#\/stats$/);
  await expect(page.getByTestId('stat-total')).toHaveText('6');
});
