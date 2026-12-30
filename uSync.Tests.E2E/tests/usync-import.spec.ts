import { type Locator, type Page } from '@playwright/test';
import { ConstantHelper, type UiHelpers } from '@umbraco/playwright-testhelpers';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { join } from 'path';
import { expect, test } from './fixtures';
import { canWriteFixtures, syncFolder } from './site';

// A dictionary item goes in through a uSync file: report it, import it, check it
// is in Umbraco, then change the file and import again. The item is deleted and
// its files removed afterwards.

const mapi = '/umbraco/management/api/v1/';
// the backoffice keeps its token in a cookie; the server swaps this placeholder for it.
const headers = { Authorization: 'Bearer [redacted]' };

const key = 'e2eab1c2-d3e4-4f56-8a7b-9c0d1e2f3a4b';
const alias = 'E2E.Import';
const file = join(syncFolder, 'Dictionary/e2e.import.config');

const dictionaryFile = (value: string) => `<?xml version="1.0" encoding="utf-8"?>
<Dictionary Key="${key}" Alias="${alias}" Level="1">
  <Info />
  <Translations>
    <Translation Language="en-US">${value}</Translation>
  </Translations>
</Dictionary>
`;

async function openUSync(page: Page, umbracoUi: UiHelpers) {
	await umbracoUi.goToBackOffice();
	await umbracoUi.content.goToSection(ConstantHelper.sections.settings);
	await page.getByRole('link', { name: 'uSync', exact: true }).click();
	// dictionary items are in the Content group.
	return page.locator('usync-action-box').filter({ has: page.getByRole('heading', { name: 'Content', exact: true }) });
}

// an action with options is a button group, and both its buttons have the same label: the first runs it.
const actionButton = (box: Locator, name: string) => box.getByRole('button', { name, exact: true }).first();

async function translation(page: Page) {
	const res = await page.request.get(mapi + 'dictionary/' + key, { headers, timeout: 30000 });
	if (res.status() === 404) return undefined;
	expect(res.status()).toBe(200);
	const item = await res.json();
	return item.translations.find((t: { isoCode: string }) => t.isoCode === 'en-US')?.translation as string | undefined;
}

test.describe('uSync import', () => {
	test.skip(!canWriteFixtures, "needs the site's uSync folder");

	test.afterAll(async ({ browser }) => {
		const page = await browser.newPage();
		await page.goto('/umbraco/section/settings');
		await page.getByTestId('section-links').waitFor();
		await page.request.delete(mapi + 'dictionary/' + key, { headers, timeout: 30000 }).catch(() => undefined);
		// deleting writes a delete marker in place of the file; take that away too.
		rmSync(file, { force: true });
		await page.close();
	});

	test('reports, imports and updates a dictionary item', { tag: '@import' }, async ({ umbracoUi, problems }) => {
		test.setTimeout(4 * 60 * 1000);
		const page = umbracoUi.page;

		mkdirSync(join(syncFolder, 'Dictionary'), { recursive: true });
		writeFileSync(file, dictionaryFile('E2E hello'));

		let settings = await openUSync(page, umbracoUi);
		await actionButton(settings, 'Report').click();
		const results = page.locator('usync-results');
		await expect(results).toBeVisible({ timeout: 2 * 60 * 1000 });
		await expect(results.locator('usync-result-group').filter({ hasText: 'Dictionary' })).toBeVisible();
		expect(await translation(page)).toBeUndefined();

		await actionButton(settings, 'Import').click();
		await expect(results).toBeVisible({ timeout: 2 * 60 * 1000 });
		await expect.poll(() => translation(page), { timeout: 30000 }).toBe('E2E hello');

		// change the file, and the next import changes the item.
		writeFileSync(file, dictionaryFile('E2E hello again'));
		settings = await openUSync(page, umbracoUi);
		await actionButton(settings, 'Import').click();
		await expect(page.locator('usync-results')).toBeVisible({ timeout: 2 * 60 * 1000 });
		await expect.poll(() => translation(page), { timeout: 30000 }).toBe('E2E hello again');

		// the import wrote nothing back over the file.
		expect(readFileSync(file, 'utf-8')).toContain('E2E hello again');
	});
});
