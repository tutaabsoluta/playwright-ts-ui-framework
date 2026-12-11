import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CartModalComponent } from './components/CartModalComponent';

export class HomePage extends BasePage {
    public readonly recommendedItemsTitle: Locator;
    public readonly recommendedProducts: Locator;
    public readonly cartModal: CartModalComponent;

    constructor(page: Page) {
        super(page);

        const recommended = page.locator('.recommended_items');
        this.recommendedItemsTitle = recommended.locator('h2.title');
        // The section is a carousel: only the products of the active slide are visible
        this.recommendedProducts = recommended.locator('.item.active .productinfo');
        this.cartModal = new CartModalComponent(page);
    }

    /** Adds the first visible recommended product to the cart and returns its product id. */
    async addRecommendedProductToCart(): Promise<string> {
        const addToCartButton = this.recommendedProducts.first().locator('.add-to-cart');
        const productId = await addToCartButton.getAttribute('data-product-id');
        if (!productId) throw new Error('The recommended product has no data-product-id');

        await addToCartButton.click();
        return productId;
    }
}
