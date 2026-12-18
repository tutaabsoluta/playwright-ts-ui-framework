import { test, expect } from '../../fixtures';

test.describe('User registration', { tag: '@regression' }, () => {
    test('Should register a new user successfully', async ({ registerPage, newUser }) => {
        // Navigate to homepage
        await registerPage.navigate('/');
        await expect(registerPage.header.logo).toBeVisible();

        // Navigate to signup/login
        await registerPage.header.goToSignupLogin();

        // Start registration
        await registerPage.fillSignUpName(newUser.name);
        await registerPage.fillSignUpEmail(newUser.email);
        await registerPage.clickSignUpButton();

        // Verify account information form
        await expect(registerPage.signUpPageHeader).toBeVisible();

        // Complete account and address information
        await registerPage.fillAccountInformation(newUser);

        // Submit registration
        await registerPage.clickCreateAccount();

        // Verify account created
        await expect(registerPage.accountCreatedHeader).toHaveText('Account Created!');
    });
});
