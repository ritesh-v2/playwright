import {test,expect} from '@playwright/test'

import { FreeRateQuotePage } from '../pages/freeRateQuotePage'

test('Verify check URL is opening', async ({ page }) => {

    const freeRate = new FreeRateQuotePage(page);

    await freeRate.openForm();

    await expect (freeRate.page).toHaveTitle(freeRate.freeRateTitle)
    
})//Validating the title

test('Verify the mortagage options are available ', async ({ page }) => {

    const freeRate = new FreeRateQuotePage(page);

    await freeRate.openForm()

    await freeRate.validateMortagageOptions();
    
})//Validating the Mortgage Options are available

test('Verify the user is correctly navigate to access Equity page', async ({ page }) => {

    const freeRate = new FreeRateQuotePage(page);

    await freeRate.openForm();

    await freeRate.navigateToaccessEquity()
    
})

test('Verify the user is correctly navigate to buy a Home page', async ({ page }) => {

    const freeRate = new FreeRateQuotePage(page);
    
    await freeRate.openForm();
    
    await freeRate.navigateTobuyAHome();
    
})

test('Verify the user is correctly navigate to refinance Mortgage page', async ({ page }) => {

    const freeRate = new FreeRateQuotePage(page);

    await freeRate.openForm();

    await freeRate.navigateToRefinanceMortgage()

})

test('Verify the lead generation for the Access Equity', async ({ page }) => {
    
})


