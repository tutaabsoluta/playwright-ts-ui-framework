import { test, expect } from '../../fixtures';

test.describe('Navigation', { tag: '@regression' }, () => {
    test('Should scroll up with the arrow button', async ({ homePage }) => {
        await homePage.navigate('/');
        await expect(homePage.heroHeading).toHaveText(homePage.heroText);

        await homePage.scrollToBottom();
        await expect(homePage.footer.subscriptionHeading).toBeInViewport();
        await expect(homePage.heroHeading).not.toBeInViewport();

        await homePage.scrollUpButton.click();

        await expect(homePage.heroHeading).toBeInViewport();
        await expect(homePage.heroHeading).toHaveText(homePage.heroText);
    });
});
