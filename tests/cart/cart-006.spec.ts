import { test, expect } from '../../fixtures';

test.describe('Cart', { tag: '@regression' }, () => {
    test('Should keep the cart after logging in', async ({ productsPage, cartPage, loginPage, testUser }) => {
        // As a guest: search, add two of the results to the cart
        await productsPage.navigate('/');
        await productsPage.header.goToProducts();
        await productsPage.search('top');
        await expect(productsPage.gridTitle).toHaveText('Searched Products');
        await expect(productsPage.productCards).not.toHaveCount(0);

        const firstId = await productsPage.addProductToCart(0);
        await productsPage.cartModal.continueShopping();
        const secondId = await productsPage.addProductToCart(1);
        await productsPage.cartModal.viewCart();

        await expect(cartPage.productRow(firstId)).toBeVisible();
        await expect(cartPage.productRow(secondId)).toBeVisible();

        // Log in and check the same products are still in the cart
        await cartPage.header.goToSignupLogin();
        await loginPage.login(testUser.email, testUser.password);
        await expect(loginPage.header.loggedInAs).toBeVisible();

        await cartPage.header.goToCart();

        await expect(cartPage.productRow(firstId)).toBeVisible();
        await expect(cartPage.productRow(secondId)).toBeVisible();
    });
});
