const {test,expect} = require('@playwright/test')


test("Exception1",async({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-exceptions/");
await page.locator("//button[contains(text(),'Add')]").click();
await page.waitForSelector("//label[contains(text(),'Row 2')]/following::input",{ state:'visible'});
await page.getByRole('button',{name:"Save"}).click();
//await expect(page.locator("//*contains(text(),'was saved')")).toHaveText(/was saved/);
await expect(page.locator('#confirmation')).toHaveText(/was saved/);
});

test("Exception 2",async ({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-exceptions/");
// await page.locator("//input['.input-field']").focus();
// await page.locator("//input['.input-field']").fill('');
await page.getByRole('button',{name:'Edit'}).click();
await page.locator('input.input-field').focus();
await page.locator('input.input-field').fill('');
await page.locator("//input['.input-field']").fill("Input text.");
await expect(page.locator('input.input-field')).toHaveValue('Input text.');
await page.getByRole('button',{name:'Save'}).click();
await expect(page.locator('#confirmation')).toHaveText(/was saved/);

});

test("Exception 4",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-exceptions/");

    await page.getByRole('button',{name:'Add'}).click();
    await expect(page.locator("//label[contains(text(),'Row 2')]/following-sibling::input")).toBeVisible({timeout:3000});
})


test.only("Test case 3: InvalidElementStateException", async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-exceptions/");
    await page.locator("//button[@name='Edit']").click();
    await page.locator('input.input-field').focus();
    await page.locator('input.input-field').fill('');
    await page.locator('input.input-field').fill('Something');
    await page.locator("//button[text()='Save']").click();
    await expect(page.locator('#confirmation')).toHaveText(/was saved/);
})


