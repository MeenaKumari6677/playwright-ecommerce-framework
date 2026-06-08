class CheckoutPage{
    constructor(page){
        this.page=page;
        this.firstName=page.locator('#first-name');
        this.lastName=page.locator('#last-name');
        this.postalCode=page.locator('#postal-code');
        this.continueBtn=page.locator('#continue');
        this.finishBtn=page.locator('#finish');
        this.successMsg=page.locator('.complete-header');
    }
    async fillDetails(){
        await
        this.firstName.fill('Meena');
        await
        this.lastName.fill('Kumari');
        await
        this.postalCode.fill('515134');
    }
    async completeOrder(){
        await this.continueBtn.click();
        await this.finishBtn.click();
    }
    async verifyOrderSuccess(){
        await this.successMsg.waitFor();

    }
    }
    module.exports={CheckoutPage};
    
    