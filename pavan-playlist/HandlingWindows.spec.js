import { expect, test } from '@playwright/test';
//browser contains multiple--> context , context contains multiple pages --> pages.
test('Handle Pages/windows',async ()=>{
   const browser =  chromium.launch();
const context=await browser.newContext();

const page1 = await context.newPage();
const page2 = await context.newPage();

const allPages = await context.pages();
console.log("No of Pages created:",allPages.length);

await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await expect(page1).toHaveTitle("OrangeHRM");

await page2.goto("https://www.orangehrm.com/");
await expect(page2).toHaveTitle("OrangeHRM HR Software | Free & Open Source HRM");
})


test.only("Handle MUltiple Pages/Windows",async ()=>{
    const browser=chromium.launch();
   const context=  browser.newContext();
   const page1=await context.newPage(); 
   
   await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
   await expect(page1).toHaveTitle("OrangeHRM");

  const  pagePromise=context.waitForEvent('page');
  await page1.locator('//a[normalize-space()="OrangeHRM, Inc"]').click();
   
  const newPage = await pagePromise;
  await expect(newPage).toHaveTitle("OrangeHRM HR Software | Free & Open Source HRM");

  await page1.waitForTimeout(3000);
  await newPage.waitForTimeout(3000);

  await browser.close();

});





