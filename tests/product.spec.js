const{test,expect}=require('@playwright/test');
const{LoginPage}=require('../pages/LoginPage');
const{ProductPage}=require('../pages/ProductPage');
const users=require('../test-data/users.json');
test('Add product to cart',async({page})=>{
    const login = new LoginPage(page);
    const product=new ProductPage(page);
    await login.goto();
    await login.login(users.validUser.username,users.validUser.password);
    await product.addProductToCart();
    await product.goToCart();
    await
    expect(page.locator('.cart_item')).toBeVisible();

});
