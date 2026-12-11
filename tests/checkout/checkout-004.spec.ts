import { test, expect } from '../../fixtures';
import { testCard } from '../../data/paymentCards';

test.describe('Checkout', { tag: '@regression' }, () => {
    test('Should download the invoice after placing an order', async ({
        productsPage,
        cartPage,
        checkoutPage,
        paymentPage,
        orderPlacedPage,
        loggedInUser,
    }) => {
        // Full purchase flow (login, cart, checkout, payment): ~15 s locally, about twice that on CI
        test.slow();

        await productsPage.header.goToProducts();
        const price = await productsPage.productCard(0).price.innerText(); // e.g. "Rs. 500"
        await productsPage.addProductToCart(0);
        await productsPage.cartModal.viewCart();

        await cartPage.proceedToCheckout();
        await checkoutPage.placeOrder();
        await paymentPage.payAndConfirm(testCard(loggedInUser));

        const invoice = await orderPlacedPage.downloadInvoice();

        expect(invoice.fileName).toBe('invoice.txt');
        expect(invoice.content).toContain(`${loggedInUser.firstname} ${loggedInUser.lastname}`);
        expect(invoice.content).toContain(`purchase amount is ${price.replace(/\D/g, '')}`);
    });
});
