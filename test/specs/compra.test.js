import LoginPage from '../pageobjects/login.page.js';

describe('Fluxo de Compra EBAC Shop', () => {
    it('Deve realizar o login e finalizar a compra', async () => {
        // 1. Login
        await LoginPage.login('cliente@ebac.art.br', '123456');

        // 2. Navegação
        const browseTab = await $('~tab-Browse'); 
        await browseTab.waitForDisplayed({ timeout: 30000 });
        await browseTab.click();

        // 3. Seleção de Produto
        const product = await $('~Ingrid Running Jacket');
        await product.waitForDisplayed({ timeout: 20000 });
        await product.click();

        // 4. Adicionar ao Carrinho
        const addToCart = await $('~Add To Cart');
        await addToCart.waitForDisplayed();
        await addToCart.click();

        // 5. Checkout
        const checkoutBtn = await $('~Continue to payment');
        await checkoutBtn.waitForDisplayed();
        await checkoutBtn.click();
        
        // 6. Pagamento e Finalização
        const cashOnDelivery = await $('~Cash on Delivery');
        await cashOnDelivery.waitForDisplayed();
        await cashOnDelivery.click();

        const finishBtn = await $('~Checkout');
        await finishBtn.click();

        // 7. Validação
        const success = await $('~Transaction successful!');
        await expect(success).toBeDisplayed();
    });
});