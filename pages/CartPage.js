class CartPage{
    constructor(page){
        this.page=page;
        this.cartItem=page.locator('.cart_item');
        this.checkoutBtn=page.locator('#checkout');
    }
        async verifyProductInCart(){
            await this.cartItem.waitFor();

        }
        async clickCheckout(){
            await this.checkoutBtn.click();


        }
    
    }
    module.exports= {CartPage};

