import { test, expect } from '../../fixtures';

test.describe('Products', { tag: '@regression' }, () => {
    test('Should filter products by brand', async ({ productsPage }) => {
        const brand = 'Polo';

        await productsPage.navigate('/');
        await productsPage.header.goToProducts();
        const expectedCount = await productsPage.brandProductCount(brand);

        await productsPage.filterByBrand(brand);

        await expect(productsPage.gridTitle).toHaveText(`Brand - ${brand} Products`);
        await expect(productsPage.productCards).toHaveCount(expectedCount);
    });
});
