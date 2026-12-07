import { test, expect } from '../../fixtures';

test.describe('Products', { tag: '@regression' }, () => {
    test('Should filter products by category', async ({ productsPage }) => {
        await productsPage.navigate('/');
        await productsPage.header.goToProducts();

        await productsPage.filterByCategory('Women', 'Dress');

        await expect(productsPage.gridTitle).toHaveText('Women - Dress Products');
        await expect(productsPage.productCards).not.toHaveCount(0);
        await expect(productsPage.productCard(0).addToCartButton).toBeVisible();
    });
});
