class ProductPage{
    constructor(page){
        this.page=page;
        this.addToCartBtn=page.locator('.btn_inventory').first();
        this.cartIcon=page.locator('.shopping_cart_link');
    }
    async addProductToCart(){
        await this.addToCartBtn.click();
    }
    async goToCart(){
        await this.cartIcon.click();

    }

    }
    module.exports={ProductPage};
    

    