const {test,expect} = require("@playwright/test");

test("Test Login", async ({page}) => {
await page.goto("https://practicetestautomation.com/practice-test-login/");
await page.getByLabel('username').fill("student",{delay:100});
await page.getByLabel('Password').fill("Password123",{delay:100});
await page.getByRole('button',{name:'Submit'}).click();
//await expect(page).toHaveUrl("/practicetestautomation.com/logged-in-successfully/");
await expect(page).toHaveURL(/practicetestautomation\.com\/logged-in-successfully\//);
await expect(page.getByRole('heading',{name:"Logged In Successfully"})).toBeVisible();
await page.getByRole('link',{name:'Log out'}).click();
});


test("Negative username test",async ({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-login/");
await page.locator("//input[@name='username']").fill("incorrectUser",{delay:300});
await page.locator("#password").fill("Password123",{delay:300});
await page.getByRole('button',{name:'Submit'}).click();
await page.waitForTimeout(1000);
await expect(page.locator('#error')).toHaveText("Your username is invalid!");


})

test("Negative password test", async ({page}) =>{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.getByLabel("Username").fill("student");
    await page.getByLabel("Password").fill("incorrectPassword");
    await page.getByRole("button",{name:'Submit'}).click();
    await page.waitForTimeout(1000);
    await expect(page.locator('.show')).toHaveText('Your password is invalid!');

});






