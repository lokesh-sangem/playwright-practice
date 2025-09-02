import { expect, test } from '@playwright/test';
let page;
test.beforeEach(async ({browser})=>{ //while using before Each or after Each it is better to use browser fixture.
    page = await browser.newPage();
await page.goto("https://www.demoblaze.com/index.html");
//login
await page.locator('#login2').click();
await page.locator('#loginusername').fill('pavanol');
await page.locator('#loginpassword').fill('test@123');
await page.click("//button[normalize-space(text())='Log in']");
});

test.afterEach(async() =>{
//logout
await page.locator('#logout2').click();
})
test.only('Home page test',async()=>{

//Home page.
const products=await page.$$("//div[@id='tbodyid']//div/h4/a");
expect(products).toHaveLength(9);
//Add product to the cart.
//await page.locator("//div[@id='tbodyid']//div/h4/a[1]").click();
await page.locator("//a[normalize-space()='Samsung galaxy s6']").click();
 page.on('dialog',async dialog =>{
if(dialog.type()=='alert'){
    console.log("Alert text:",dialog.message());
    expect(dialog.message()).toContain("Product added");
    await dialog.accept();
}
});

//now trigger the alert.
await page.click("//a[normalize-space(text())='Add to cart']");



})


