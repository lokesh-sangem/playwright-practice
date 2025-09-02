const {test, expect} = require('@playwright/test');

test("Working with Dropdown",async({page})=>{
await page.goto("https://freelance-learn-automation.vercel.app/signup");
await page.getByPlaceholder("Name").fill("Lokesh Sangem",{delay:200});
await page.getByPlaceholder("Email").fill("vinaysangem2001@gmail.com",{delay:200});
await page.fill('#password','Lokesh@123',{delay:200});
await page.getByLabel('Testing').check();
await page.getByLabel('solarpunk').check();
await page.getByLabel('AWS - Category Updated').check();
//await page.locator("//input[value='Male']").check();
await page.getByLabel('Male').check();
// await expect(page.locator("//input[value='Male']")).toBeChecked();
await expect(page.getByLabel('Male')).toBeChecked();

const stateDropdown=await page.locator('select#state');
await expect(stateDropdown).toBeVisible();

await stateDropdown.selectOption({label: 'Goa'});
const options = await stateDropdown.locator('option').allTextContents();
console.log('All states:',options);



});


test('test', async ({ page }) => {
  await page.goto('https://freelance-learn-automation.vercel.app/signup');
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('lokesh ');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('lokeshsangem2001@gmail.com');
  await page.getByRole('textbox', { name: 'Password must be atleast 6' }).click();
  await page.getByRole('textbox', { name: 'Password must be atleast 6' }).fill('Lokesh@123');
  await page.getByRole('checkbox', { name: 'Testing' }).check();
  await page.getByRole('checkbox', { name: 'solarpunk' }).check();
  await page.getByRole('checkbox', { name: 'AWS - Category Updated' }).check();
  await page.locator('#gender2').check();
  await page.locator('#gender1').check();
  await page.locator('#state').selectOption('Jharkhand');
  await page.locator('#hobbies').selectOption('Playing');
  await page.getByRole('button', { name: 'Sign up' }).click();
});


test.only('test2',async({page})=>{
    await page.goto('https://freelance-learn-automation.vercel.app/signup');
    await page.getByRole('textbox',{name:'Name'}).click();
    await page.getByPlaceholder("Name").fill('lokeshss');
    await page.getByRole('textbox',{name:'Email'}).click();
    await page.getByPlaceholder("Email").fill("lokeshsangem2001@gmail.com");
    await page.getByPlaceholder("Password").fill("Lokesh@123244",{delay:200});
    await page.getByRole('checkbox',{name:'Testing'}).check();
     await page.getByRole('checkbox',{name:'solarpunk'}).check();
    await page.locator('#gender1').check();
    await page.locator('#gender2').check();
    await page.locator('#state').selectOption('Goa');
    await page.locator('#hobbies').selectOption('Reading');
    await page.waitForTimeout(2000);
    await page.getByRole('button',{name:'Sign up'}).click();
})

//test.only("Working")

// npx playwright codegen 

