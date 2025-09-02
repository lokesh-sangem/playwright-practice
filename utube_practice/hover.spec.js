const {test,expect} = require('@playwright/test');

// test('Hover Test',async({page})=>{
//     await page.goto('https://freelance-learn-automation.vercel.app/login');
//     await page.getByPlaceholder("Enter Email").fill("sangem2001@gmail.com");
//     await page.getByPlaceholder("Enter Password").fill("Lokesh@123");
//     await page.getByRole('button',{ name:'Sign in'}).click();
//     await page.locator('.cartBtn').hover({force: true});
//     await page.waitForTimeout(2000);
//     await page.locator('.cartBtn').click();
//     await page.waitForTimeout(2000);
// });

test("Hover Test",async({page})=>{
    await page.goto('https://freelance-learn-automation.vercel.app/login');

    await page.getByPlaceholder("Enter Email").fill("sangem@gmail.com");
    await page.getByPlaceholder("Enter Password").fill("Lokesh@123");
    await page.getByRole('button',{name:"Sign in"}).click();
    await page.locator('//span[text()="Manage"]').hover({force: true});
    await page.waitForTimeout(2000);
    await page.locator("//a[normalize-space()='Manage Courses']").click();
    await page.waitForTimeout(2000);
    
})
