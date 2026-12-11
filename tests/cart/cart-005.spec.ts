import { test, expect } from '../../fixtures';

test.describe('Cart', { tag: '@regression' }, () => {
    test('Should add a recommended item to the cart', async ({ homePage, cartPage }) => {
        await homePage.navigate('/');

        await homePage.recommendedItemsTitle.scrollIntoViewIfNeeded();
        await expect(homePage.recommendedItemsTitle).toBeVisible();

        const productId = await homePage.addRecommendedProductToCart();
        await homePage.cartModal.viewCart();

        await expect(cartPage.productRow(productId)).toBeVisible();
    });
});
