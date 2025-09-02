import {test,expect,chromium} from '@playwright/test';

test("Handle pages/windows",async({page})=>{
//note : browser contains context and context contains multiple pages.
    const browser = await chromium.launch();
    const context =await browser.newContext();

    const page1=await context.newPage();

    const page2=await context.newPage();

    const allPages=context.pages(); // context.pages() returns all the pages present inside the context.
    console.log("No of pages created:",allPages.length);

    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await expect(page1).toHaveTitle("OrangeHRM");
    
    await page2.goto("https://www.orangehrm.com/");
   await expect(page1).toHaveTitle("OrangeHRM HR Software | Free & Open Source HR");
   
})

test.only('Handle Multiple Pages/Windows',async()=>{
    // const browser = await chromium.launch();
    // const context = await browser.newContext();
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page1 = await context.newPage();
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await expect(page1).toHaveTitle("OrangeHRM");

    const pagePromise = context.waitForEvent('page'); // it will open new page in empty tab.
   await page1.locator("//a[normalize-space()='OrangeHRM,Inc']").click();

   const newPage = await pagePromise;
   await expect(newPage).toHaveTitle("OrangeHRM HR Software | Free & Open Source HR");
   await page1.waitForTimeout(3000);
   await newPage.waitForTimeout(3000);

   await browser.close();
    //const page2 = await context.newPage();
    // await page2.goto("https://www.orangehrm.com/");
    // await expect(page2).toHaveTitle("OrangeHRM HR Software | Free & Open Source HR")
    // const allPages = context.pages();
    // console.log("No.of pages created",allPages.length);

})




//mahalaxmi//anu furniture//