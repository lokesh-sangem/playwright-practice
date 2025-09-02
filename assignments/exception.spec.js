const {test,expect} = require("@playwright/test");


test.only("Test6:Time Out Exception", async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-exceptions/");
    await page.getByRole('button',{name:'Add'}).click();
    await page.waitForTimeout(3000);
    await expect(page.locator("//label[text()='Row 2']//following::input")).toBeVisible();
});

test("Expection Test1: NoSuchElementException", async ({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-exceptions/");
    await page.getByRole("button",{name:'Add'}).click();
    const ele = await page.getByLabel('Row 2');
    
   await page.waitForSelector('//label[text()="Row 2"]//following-sibling::input', { state: 'visible' });
//    await expect(ele).toBeVisible({timeout:10000});
//await expect(page.getByLabel('Row 2')).toBeVisible({ timeout: 10000 });
     

}
    );

//     test.only('test:NoSuchElementException', async ({ page }) => {
//   await page.goto('https://practicetestautomation.com/practice-test-exceptions/');
//   await page.getByRole('button', { name: 'Add' }).click();
//   await page.getByRole('textbox').nth(1).toBeVisible({timeout:10000});
// });


test("Test2:ElementNotInteractableException", async ({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-exceptions/");
    await page.getByRole("button",{name:'Add'}).click();
    await page.waitForSelector('//label[text()="Row 2"]//following-sibling :: input',{state:'visible'});
    await page.locator('//label[text()="Row 2"]//following-sibling :: input').fill("Hello something");
    await page.waitForTimeout(2000);
    await page.waitForSelector("//button[@name='Save']",{state:'visible'});
    await page.locator("//button[text()='Save']").click();
    await expect(page.locator("#confirmation")).toHaveText('Row 2 was saved');


})

test("Test 5:",async ({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-exceptions/");
    await page.getByRole("button",{name:'Add'}).click();
    await page.waitForTimeout(3000);
    await page.locator('//label[text()="Row 2"]//following-sibling::input',{state:'visible'});
});




// test.only("Time Out Exception:2", async({page})=>{
// await page.goto("https://practicetestautomation.com/practice-test-exceptions/");
// //await page.locator('//button[contains(text(),"Add")]').click();
// await page.getByRole('button',{name:'Add'}).click();
// await page.waitForTimeout(3000);
// await expect(page.locator("//label[text()='Row 2']//following::input")).toBeVisible();

// })




