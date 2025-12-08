import {test, expect} from '@playwright/test'

test.beforeEach(async ({ page }) => {

     const flipakartURL : string  = "https://www.flipkart.com/";
     await page.goto(flipakartURL); // Navigating to URL

})

test('Verify title of the page', async ({ page }) => {

    await expect(page).toHaveTitle('Online Shopping India Mobile, Cameras, Lifestyle & more Online @ Flipkart.com');

})

test('Verify login with the invalid username ', async ({ page }) => {
    
    const loginButton =  page.getByRole('link', { name: 'Login Login' })

    await loginButton.click()

    //let username = "8369050973"; // Login using the mobile number

   // const inputLocator = page.locator('form').filter({hasText : 'Enter Email/Mobile numberBy'}).getByRole('textbox')

    //await inputLocator.fill(username)

    const requestOTP = page.getByRole('button',{name : 'Request OTP'})

    await requestOTP.click()

    const invalidUsername =  await page.getByText('Please enter valid Email ID/').innerText()

    console.log(invalidUsername)

    let invalidUsernameAlert = 'Please enter valid Email ID/Mobile number';

    expect(invalidUsername).toContain(invalidUsernameAlert); // Checking the expected with the actual alert message

    console.log(`This are two values ${invalidUsername} and ${invalidUsernameAlert} `);
})

test('Verify the request OTP for the Valid login ', async ({ page }) => {

    const loginButton =  page.getByRole('link', { name: 'Login Login' })

    await loginButton.click()

    let username = "8369050973"; //Login using the mobile number

    const inputLocator = page.locator('form').filter({hasText : 'Enter Email/Mobile numberBy'}).getByRole('textbox')

    await inputLocator.click() //Click on the text field

    await inputLocator.fill(username) // Fill the username

    const requestOTP = page.getByRole('button',{name : 'Request OTP'})

    await requestOTP.click() // Click on the request OTP button

    await page.getByRole('button',{name : 'CONTINUE'}).click();

    const otpSent = page.getByText('OTP sent to Mobile')

    await expect(otpSent).toBeVisible() 
    
})