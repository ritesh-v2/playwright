import {type Page, type Locator, expect} from '@playwright/test'


export class FreeRateQuotePage {

    readonly page : Page;
    readonly questionText : Locator;
    readonly freeRateTitle : string;
    readonly accessEquity : Locator;
    readonly buyAHome : Locator;
    readonly refinanceMortgage : Locator;
    readonly accessEquityText : Locator
    readonly buyAHomeText : Locator
    readonly refinanceMortgageText : Locator
    readonly equityAccess : Locator
    readonly continueButton : Locator

    constructor(page : Page){
        this.page = page;
        this.questionText = page.getByText('What type of home loan are you looking for?');
        this.freeRateTitle = 'Apply For A Home Refinance or Home Purchase | CrossCountry Mortgage';
        this.accessEquity = page.getByRole('link',{name:'Access Equity'});
        this.buyAHome = page.getByRole('link',{name:'Buy a Home'});
        this.refinanceMortgage = page.getByRole('link',{name:'Refinance Mortgage'});
        this.accessEquityText = page.getByText('How much equity do you want to access?')
        this.buyAHomeText = page.getByText('How will you use this home?')
        this.refinanceMortgageText = page.getByText('How will you use this home?')
        this.equityAccess = page.getByRole('textbox',{name:'CashOutAmountInput'})
        this.continueButton = page.getByRole('button',{name:'continue'})
    }

    async openForm(){

        await this.page.goto('https://forms.test.crosscountrymortgage.com/loan/free-rate-quote');
        await this.questionText.waitFor({state:'visible'});
    }

    async validateMortagageOptions(){

        await expect(this.accessEquity).toBeVisible();
        await expect(this.buyAHome).toBeVisible();
        await expect(this.refinanceMortgage).toBeVisible();
    }

    async navigateToaccessEquity(){

        await this.accessEquity.click()
        await expect(this.accessEquityText).toHaveText('How much equity do you want to access?')
    }

    async navigateTobuyAHome(){
       
        await this.buyAHome.click();
        await expect(this.buyAHomeText).toHaveText('How will you use this home?');
    
    }

    async navigateToRefinanceMortgage(){
     
        await this.refinanceMortgage.click();
        await expect(this.refinanceMortgageText).toHaveText('How will you use this home?')
    }

    async equityAccessAmount(){
        await this.equityAccess.fill('350000')
        await this.continueButton.click();
    }

}