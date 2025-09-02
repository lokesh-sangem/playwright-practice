const {test,expect} = require('@playwright/test');


test('Verify Application title',async({page})=>{
   await page.goto('https://google.com');
   const url = await page.url();
    await expect(page).toHaveTitle(/Google/);
    console.log("Title is:"+url);

    const title = await page.title();

    console.log("Title is:"+title);
   await expect(page).toHaveTitle("Google");
   await expect(page).toHaveURL("https://www.google.com/");
})

