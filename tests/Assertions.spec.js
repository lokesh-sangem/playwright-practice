const {test,expect} = require('@playwright/test');

test('AssertionsTest', async({page})=>{
//open app url 
await page.goto('https://demo.nopcommerce.com/register');
//1) expect (page).toHaveURL()
await expect(page).toHaveURL('https://demo.nopcommerce.com/register');
await expect(page).not.toHaveURL('https://demo.nopcommerce.com/login');
//2) expect (page).toHaveTitle()
await expect(page).toHaveTitle('nopCommerce demo store. Computers');
//3) expect (locator).toBeVisible() - Element is visible 
const logoElement=await expect(page.locator('.header-logo'));
await expect(logoElement).toBeVisible();
// 4) expect(locator).toBeEnabled() - Element is enabled
const searchStoreBox=await page.locator('#small-searchterms');
await expect(searchStoreBox).toBeEnabled(); //toBeDisabled() is opp to it.
// 5) expect (locator).toBeChecked() - to check whether the checkbox is checked or not
//input[@id='gender-male']
//radio button
const maleRadioButton=await page.locator('#gender-male').click();

await expect(maleRadioButton).toBeChecked();

//checkbox
const newsletterCheckbox= await page.locator("//input[@id='Newsletter']");
await expect(newsletterCheckbox).toBeChecked();

//6) expcet(locator).toHaveAttribute() Element has attribute.
const regButton = await page.locator('#register-button')
await expect(regButton).toHaveAttribute('type','submit');

//7) toHaveText() - check the text of the element match should be exact
await expect(await page.locator('.page-title h1')).toHaveText('Register');//full Text
//8) toContainText() - check the text of the element match should be partial
await expect(await page.locator('.page-title h1')).toContainText('Register'); //partial text.

//9)expect(locator).toHaveValue(value) Input has a value
const emailInput = await page.locator('#Email');
await emailInput.fill('test@demo.com');
await expect(emailInput).toHaveValue('test@demo.com');

//10)expect(locator).toHaveCount(count) - to check the number of elements
  const options = await page.locator('select[name="DateOfBirthMonth"] option');
  await expect(options).toHaveCount(13);

  await expect(options).not.toHaveCount(12);


} );





