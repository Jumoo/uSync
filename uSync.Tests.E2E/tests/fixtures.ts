import { expect, type Page } from '@playwright/test';
import { test as base } from '@umbraco/playwright-testhelpers';

// uSync's management API.
const syncApi = '/umbraco/usync/api/';

// Umbraco's own auth client sometimes logs a failed token refresh when a
// stored session is reused; that's not ours. The failed-resource lines are
// covered by the API response check below.
const ignoredConsole = [/\[UmbAuthClient\]/, /^Failed to load resource/];

export type PageProblems = {
	consoleErrors: string[];
	apiFailures: string[];
};

/**
 * The Umbraco testhelpers `test`, plus a `problems` fixture that collects
 * browser console errors and failed uSync API calls, and fails
 * the test if there were any.
 */
export const test = base.extend<{ problems: PageProblems }>({
	problems: async ({ page }, use) => {
		const problems: PageProblems = { consoleErrors: [], apiFailures: [] };

		page.on('console', (msg) => {
			if (msg.type() !== 'error') return;
			const text = msg.text();
			if (ignoredConsole.some((re) => re.test(text))) return;
			problems.consoleErrors.push(text);
		});
		page.on('pageerror', (err) => problems.consoleErrors.push(err.message));
		page.on('response', (res) => {
			if (res.url().includes(syncApi) && res.status() >= 400) {
				problems.apiFailures.push(res.status() + ' ' + res.request().method() + ' ' + res.url());
			}
		});

		await use(problems);

		// soft, so both lists are reported when both have something in them.
		expect.soft(problems.apiFailures, 'uSync API calls that failed').toEqual([]);
		expect.soft(problems.consoleErrors, 'browser console errors').toEqual([]);
	},
});

export { expect };

/** Open a backoffice path, e.g. `section/settings/workspace/usync-root`. */
export async function openBackOffice(page: Page, path: string) {
	await page.goto('/umbraco/' + path);
}
