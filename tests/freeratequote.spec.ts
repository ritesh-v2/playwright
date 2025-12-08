import {test , expect} from '@playwright/test'

test.beforeEach(async ({ page }) => {
    
    await page.goto('https://forms.test.crosscountrymortgage.com/loan/free-rate-quote');

})

test('Verify user is Navigating to the free rate form', async ({ page }) => {

    await expect(page).toHaveTitle('Apply For A Home Refinance or Home Purchase | CrossCountry Mortgage')

    await expect(page.getByText('What type of home loan are you looking for?')).toBeVisible();
    
})

test('Verify all mortagage options are available ',async({page}) => {

    const accessEquity = page.getByRole('link',{name:'Access Equity'})

    const buyAHome = page.getByRole('link',{name:'Buy a Home'})

    const refinanceMortgage = page.getByRole('link',{name:'Refinance Mortgage'})

    // const accessEquity = page.getByRole('link',{name:'Access Equity'})
    await expect(accessEquity).toBeVisible();

    // const buyAHome = page.getByRole('link',{name:'Buy a Home'})
    await expect(buyAHome).toBeVisible();

    // const refinanceMortgage = page.getByRole('link',{name:'Refinance Mortgage'})
    await expect(refinanceMortgage).toBeVisible();

})

// test('Verify to create the lead for the Access equity', async ({ page }) => {


    
// })

// test('Verify to create the lead for the Buy a Home', async ({ page }) => {
    
// })

// test('Verify to create the lead for the Refinance Mortgage', async ({ page }) => {
    
// })

// // test('Verify the thank You page post lead creation', async ({ page }) => {
    
// // })

// await page1.getByRole('group', { name: 'Estimated Purchase Price' }).getByRole('slider').click();
// await page1.getByRole('group', { name: 'Estimated Purchase Price' }).getByRole('slider').click();
// await page1.locator('div').filter({ hasText: '445000' }).nth(5).click();
// await page1.locator('div').filter({ hasText: '535000' }).nth(5).click();
// await page1.locator('div').filter({ hasText: '535000' }).nth(5).click();
// await page1.locator('.form-group.range-slider.purchase > .slider > .slider-track > .slider-track-high').first().click();
await page1.locator('div:nth-child(3) > .slider-track > .slider-selection').click();



await page1.locator('div:nth-child(3) > .slider-track > .slider-track-high').click();