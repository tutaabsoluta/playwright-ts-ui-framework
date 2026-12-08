import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CartModalComponent } from './components/CartModalComponent';

export class ProductDetailsPage extends BasePage {
    public readonly name: Locator;
    public readonly category: Locator;
    public readonly price: Locator;
    public readonly availability: Locator;
    public readonly quantityInput: Locator;
    public readonly addToCartButton: Locator;
    public readonly cartModal: CartModalComponent;
    public readonly reviewNameInput: Locator;
    public readonly reviewEmailInput: Locator;
    public readonly reviewTextInput: Locator;
    public readonly reviewSubmitButton: Locator;
    public readonly reviewSuccess: Locator;

    constructor(page: Page) {
        super(page);

        const info = page.locator('.product-information');
        this.name = info.locator('h2');
        this.category = info.locator('p').filter({ hasText: 'Category:' });
        this.price = info.getByText(/^Rs\. \d+$/);
        this.availability = info.locator('p').filter({ hasText: 'Availability:' });
        this.quantityInput = page.locator('#quantity');
        this.addToCartButton = info.getByRole('button', { name: 'Add to cart' });
        this.cartModal = new CartModalComponent(page);

        const reviewForm = page.locator('#review-form');
        this.reviewNameInput = reviewForm.locator('#name');
        this.reviewEmailInput = reviewForm.locator('#email');
        this.reviewTextInput = reviewForm.locator('#review');
        this.reviewSubmitButton = reviewForm.locator('#button-review');
        this.reviewSuccess = page.locator('#review-section');
    }

    async submitReview(review: { name: string; email: string; text: string }) {
        await this.reviewNameInput.fill(review.name);
        await this.reviewEmailInput.fill(review.email);
        await this.reviewTextInput.fill(review.text);
        await this.reviewSubmitButton.click();
    }

    async setQuantity(quantity: number) {
        await this.quantityInput.fill(String(quantity));
    }

    async addToCart() {
        await this.addToCartButton.click();
    }
}
