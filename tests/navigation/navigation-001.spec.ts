import { test, expect } from '../../fixtures';

test.describe('Navigation', { tag: '@regression' }, () => {
    test('Should open the Test Cases page and expand a test case', async ({ page, testCasesPage }) => {
        await testCasesPage.navigate('/');
        await expect(testCasesPage.header.logo).toBeVisible();

        await testCasesPage.header.goToTestCases();

        await expect(page).toHaveURL(/\/test_cases$/);
        await expect(testCasesPage.heading).toBeVisible();
        await expect(testCasesPage.testCaseTitles).not.toHaveCount(0);
        await expect(testCasesPage.testCaseTitle(1)).toContainText('Register User');

        const steps = await testCasesPage.openTestCase(1);
        await expect(steps.first()).toBeVisible();
        await expect(steps.first()).toHaveText('1. Launch browser');
    });
});
