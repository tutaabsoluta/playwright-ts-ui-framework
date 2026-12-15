import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CartModalComponent } from './components/CartModalComponent';

export class HomePage extends BasePage {
    public readonly recommendedItemsTitle: Locator;
    public readonly recommendedProducts: Locator;
    public readonly cartModal: CartModalComponent;
    public readonly heroHeading: Locator;
    public readonly scrollUpButton: Locator;
    public readonly heroText = 'Full-Fledged practice website for Automation Engineers';

    constructor(page: Page) {
        super(page);

        const recommended = page.locator('.recommended_items');
        this.recommendedItemsTitle = recommended.locator('h2.title');
        // The section is a carousel: only the products of the active slide are visible
        this.recommendedProducts = recommended.locator('.item.active .productinfo');
        this.cartModal = new CartModalComponent(page);
        // The hero is a carousel with the same heading in every slide: look at the active one
        this.heroHeading = page.locator('#slider-carousel .item.active h2');
        this.scrollUpButton = page.locator('#scrollUp');
    }

    async scrollToBottom() {
        await this.footer.subscriptionHeading.scrollIntoViewIfNeeded();
    }

    /** Scrolls back to the top without the arrow button (keyboard Home key). */
    async scrollToTopWithKeyboard() {
        await this.page.keyboard.press('Home');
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
