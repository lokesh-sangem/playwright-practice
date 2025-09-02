const{test,expect} = require("@playwright/test");
test('OrangeHRM Login Test',async({page})=>{
    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    //note : getByAltText to locate an element by its alt attribute.
    //getByAltText() to locate an element ,usually image,by its text alternative. 
    //const logo=await page.getByAltText('company-branding');
    // await expect(logo).toBeVisible();

    //  await page.getByPlaceholder('username').fill('Admin');
    //  await page.getByPlaceholder('Password').fill('admin123');
    //  await page.getByRole('button',{name:'Login'}.click());
    //  await page.getByRole('button',{type:'submit'}).click(); // making a try with 
    //  await page.waitForTimeout(5000);
     
//    ===============================================

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.getByLabel('E-Mail Address').fill('username');
await page.getByLabel('Password').fill('passwordtest');
await page.getByRole();
})