import { expect, test as setup } from '@playwright/test';
import { ConstantHelper, UiHelpers } from '@umbraco/playwright-testhelpers';
import { STORAGE_STATE } from '../playwright.config';

// Sites made by New-TestSite sign the browser in by themselves (the
// BackOfficeAutoLogin composer), so there is nothing to type. Other sites,
// like the dev site, show the login form, and then we sign in as the
// unattended install user.
const login =
	process.env.UMBRACO_USER_LOGIN ?? process.env.UMBRACO__CMS__UNATTENDED__UNATTENDEDUSEREMAIL;
const password =
	process.env.UMBRACO_USER_PASSWORD ??
	process.env.UMBRACO__CMS__UNATTENDED__UNATTENDEDUSERPASSWORD;

setup('authenticate', async ({ page }) => {
	const umbracoUi = new UiHelpers(page);
	await page.goto('/umbraco');

	const backoffice = page.getByTestId('section-links');
	const loginForm = page.locator('input[type="password"]');
	await expect(backoffice.or(loginForm).first()).toBeVisible({ timeout: 60 * 1000 });

	if (!(await backoffice.isVisible())) {
		if (!login || !password) {
			throw new Error(
				'The site shows a login form and there is no login. Set UMBRACO_USER_LOGIN and UMBRACO_USER_PASSWORD (see .env.example).',
			);
		}
		await umbracoUi.login.enterEmail(login);
		await umbracoUi.login.enterPassword(password);
		await umbracoUi.login.clickLoginButton();
	}

	await umbracoUi.login.goToSection(ConstantHelper.sections.settings);
	await page.context().storageState({ path: STORAGE_STATE });
});
