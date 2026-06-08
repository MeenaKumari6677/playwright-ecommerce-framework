const{test,expect} = require('@playwright/test');
const{LoginPage}=require('../pages/LoginPage');
const users=require('../test-data/users.json');
test('Login Test',async({page})=>
{
    const login = new LoginPage(page);

await login.goto();
await login.login(users.validUser.username,users.validUser.password);
await expect(page).toHaveURL(/inventory/);
});