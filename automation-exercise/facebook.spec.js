import { expect, test } from '@playwright/test';

test('Home page',async ({page})=>{
    await page.goto("https://www.facebook.com/");
    await page.waitForTimeout(5000);
   const title= await page.title();
   console.log(title);

   await expect(page).toHaveTitle('Facebook – log in or sign up');
   await page.waitForTimeout(5000);
})

test('Home page3',async ({page})=>{
    await page.goto('https://www.facebook.com/');
    await page.locator("//input[@id='email']").fill('Lokesh1223');
    await page.locator("#pass").fill('Lokesh@123');
    const pageTitle=await page.title();
    console.log(pageTitle);

});

test('Home page5' , async ({ page }) => {
    await page.setExtraHTTPHeaders({
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)...'
    });

    const response = await page.goto("https://www.facebook.com/");
    console.log("Response status:", response.status());

    await page.waitForFunction(() => document.title.length > 0);
    const title = await page.title();
    console.log("Page title:", title);

    await expect(page).toHaveTitle('Facebook – log in or sign up');
});

test('Home page 4', async ({page})=>{
    await page.goto("https://www.facebook.com/");
    await page.locator("//input[@id='email']").fill("Lokesh");
    await page.locator("#pass").fill("nizamabad");
    await page.locator("//button[text()='Log in']").click();
});

test('Home page 5', async ({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
await page.waitForLoadState('load');
await page.locator("//input[@placeholder='Username']").fill("Admin");
await page.locator("//input[@placeholder='Password']").fill("admin123");
await page.locator("//button[normalize-space()='Login']").click();
// await expect(page).toHaveURL('');
//await page.waitForTimeout(5000);
await expect(page).toHaveUrl('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
await page.waitForTimeout(5000);


});

test.only('Home page6', async({page})=>{
await page.goto("https://www.facebook.com/register");
await page.locator("#month").selectOption('Sep');
await page.waitForTimeout(200);
await page.locator("//select[@name='birthday_month']").selectOption('{value:8}');
await page.waitForTimeout(200);
await page.locator("//select[@name='birthday_year']").selectOption('{value:2024}');

})





