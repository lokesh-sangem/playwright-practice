import {test,expect} from '@playwright/test'

test.only("Home page test",async ({page})=>{
    //login
    await page.goto("https://demoblaze.com/index.html");
    //home page
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill("pavanol");
    await page.locator('#loginpassword').fill("test@123");
    await page.click('//button[normalize-space()="Log in"]').click();

    //Home page
   const products =await page.$$('.hrefch');
   expect(products).toHaveLength(9);
    //logout
    await page.locator('#logout2').click();
});

test("Add Product to cart Test",async ({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
//login
   await page.locator('#login2').click();
    await page.locator('#loginusername').fill("pavanol");
    await page.locator('#loginpassword').fill("test@123");
    await page.click('//button[normalize-space()="Log in"]').click();

    //Add product to cart
    await page.locator("//a[normalize-space()='Samsung galaxy s6']").click();
    await page.locator('//a[normalize-space()="Add to cart"]').click();

    page.on("dialog",async dialog => {
      expect(dialog.message()).toContain('Product added.')
      await dialog.accept();
    })
//Logout
await page.locator('#logout2').click();

});