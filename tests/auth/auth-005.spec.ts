import { test, expect } from '../../fixtures';

test.describe('User registration', { tag: '@regression' }, () => {
    test('Should not register a user with an existing email', async ({ registerPage, testUser }) => {
        // testUser is already registered through the API
        await registerPage.navigate('/');
        await registerPage.header.goToSignupLogin();

        await registerPage.fillSignUpName(testUser.name);
        await registerPage.fillSignUpEmail(testUser.email);
        await registerPage.clickSignUpButton();

        await expect(registerPage.signupError).toBeVisible();
        await expect(registerPage.signUpPageHeader).toBeHidden();
    });
});
