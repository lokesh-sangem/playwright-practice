const{test,expect}=require('@playwright/test');

test('locators test script',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    // await page.locator('id=input-firstname').fill("lokesh");
    // await page.waitForTimeout(5000);
     //class attribute
    //  const logo=await page.locator('.img-responsive');
    //  expect(logo).toBeVisible();
// ==============================================
    // const logo = await page.locator('.img-responsive');
    // const logoImageStatus = await logo.isEnabled();
    // console.log("LOgo image status:"+logoImageStatus);
    // console.log(logoImageStatus);
// ======= approach 1================
    // await page.locator('xpath=//input[@id="input-firstname"]').fill("Lokesh");
    // await page.locator('xpath=//input[@id="input-lastname"]').fill("Sangem");
    // await page.locator('xpath=//input[@id="input-email"]').fill("sangem201@gmail.com");
    // ================ appraoch 2 ==================
    // await page.fill('xpath=//input[@id="input-firstname"]','Lokesh');
    // await page.fill('xpath=//input[@id="input-lastname"]','Sangem');

    // await page.waitForTimeout(5000);
    // ================ appraoch 3 using css selector ==================

    //css selector
     await page.locator('#input-firstname').fill("Lokesh");
      await page.fill('#input-lastname','Sangem');
       await page.waitForTimeout(5000);
       
       


})


// Xpath Locators.

test.only('Locators',async ({page})=>{
await page.goto("https://www.demoblaze.com/index.html");
await page.click("//a[@id='login2']");
await page.locator("//input[@id='loginusername']").fill("Lokesh");
await page.locator("//input[@id='loginpassword']").fill("Lokesh@123");
await page.click("//button[normalize-space()='Log in']")
//verify logout link presence
const logoutlink = await page.locator("//a[normalize-space()='Log out']");
await expect(logoutlink).toBeVisible();
await page.waitForTimeout(5000);
await page.close();

});

test('Locators2 ',async({page})=>{
const elements = await page.$$('');
})





