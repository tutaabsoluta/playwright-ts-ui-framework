import { test, expect } from '../../fixtures';

test.describe('Logout flow', { tag: '@regression' }, () => {
    test('Should logout and return to the login page', async ({ page, loginPage, loggedInUser }) => {
        await loginPage.header.logout();

        await expect(page).toHaveURL(/\/login$/);
        await expect(loginPage.header.loggedInAs).toBeHidden();
        await expect(loginPage.header.logoutLink).toBeHidden();
        await expect(loginPage.header.signupLoginLink).toBeVisible();
    });
});
