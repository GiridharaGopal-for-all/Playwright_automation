

export class Home_pg{

    constructor(page){
        this.page=page
        this.phone=this.page.locator('//h4[@class="card-title"]//a')
        this.addbutton=this.page.locator('//button[@class="btn btn-info"]')

    }

    async selecting_phone(mobile){
        const phonename=await this.phone.allTextContents()//for multiple values we use []

        for (let i =0;i<phonename.length;i++){

            if (await phonename[i].trim()===mobile){
                await this.addbutton.nth(i).click()
                
            }
        }

    }

}