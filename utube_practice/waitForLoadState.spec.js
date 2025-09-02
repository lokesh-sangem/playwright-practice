const{test,expect} = require('@playwright/test');

test("Working with load state", async({page})=>{
await page.goto("https://freelance-learn-automation.vercel.app/login");
//await page.getByPlaceholder("Enter Email").fill("Lokesh@123");
//await page.getByPlaceholder("Enter Password").fill();
await page.getByText('New user? Signup').click()

await page.waitForLoadState("networkidle")
const count=await page.locator("input[type='checkbox']").count();
console.log(count);
expect(count).toBe(6);

})

//<a class="subLink" href="/signup">New user? Signup</a>