const{test,expect} = require("@playwright/test");


test("Working with multiple tabs",async ({browser})=>{
    //await page.goto("https://");
   const context= await browser.newContext();

  const page = await context.newPage();

  await page.goto("https://freelance-learn-automation.vercel.app/login");
//   await page.locator("//a[contains(@href,'facebook')]");

 const [newPage]=await Promise.all
 (
    [
      context.waitForEvent("page"), // waits for a new tab to open
       page.locator("(//a[contains(@href,'facebook')])[1]").click() //triggers the new tab
    ]
 )
 await newPage.waitForTimeout(3000)

   await newPage.locator("(//input[@name='email'])[2]").fill("mukesh@gmail.com") 
   //await newPage.waitForTimeout(3000)
   //await newPage.close()
   // here i want to come to main tab
   await page.locator("#email1").fill("admin@gmail.com")
   //await page.waitForTimeout(3000)
   

})


test("Working with task2", async({browser})=>{

})