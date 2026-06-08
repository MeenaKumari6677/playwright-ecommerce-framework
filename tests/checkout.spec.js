const{test}=require('@playwright/test');
const{LoginPage}=require('../pages/LoginPage');
const{ProductPage}=require('../pages/ProductPage');
const{CartPage}=require('../pages/CartPage');
const{CheckoutPage}=require('../pages/CheckoutPage');
const users=require('../test-data/users.json');
test('Complete checkout flow',async({page})=>{
    const login = new LoginPage(page);
    const product=new ProductPage(page);
    const cart=new CartPage(page);
    const checkout=new CheckoutPage(page);

    await login.goto();
    await login.login(users.validUser.username,users.validUser.password);
    await product.addProductToCart();
    await product.goToCart();
    await cart.verifyProductInCart();
    await cart.clickCheckout();

    await checkout.fillDetails();
    await checkout.completeOrder();
    await checkout.verifyOrderSuccess();

});