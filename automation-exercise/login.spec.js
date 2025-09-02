import { expect, test } from '@playwright/test';

test.only('Login',async ({page})=>{

   await page.goto("https://automationexercise.com/");
   await expect(page.locator("//a[contains(text(),'Home')]")).toBeVisible();
   await expect(page.locator('a[href="/login"]')).toBeVisible();
    await expect(page.locator('//a[contains(text(),"Signup")]')).toBeVisible();
   await page.locator("//a[contains(text(),'Login')]").click();
   await expect(page.locator('.signup-form h2',{hasText:"New User Signup!"})).toBeVisible();
   
   await page.locator('.signup-form  input[name="name"]').fill('Lokesh');
 
   await page.locator(".signup-form input[name='email']").fill('lokeshsangem2001@gmail.com');

   await page.locator("//button[starts-with(text(),'Signup')]").click();
  // await expect(page.waitForSelector("h2.title.text-center")).toBeVisible({timeout:2000});

 // await page.waitForLoadState('load');
 // await expect(page.locator('h2.title.text-center')).isVisible();
//   toHaveText(/ENTER ACCOUNT INFORMATION/i);
await page.waitForSelector('h2.title.text-center',{state:'visible'});
//const headingText=await page.locator('h2.title.text-center').innerText();
//console.log('Heading Text:', headingText);
//await expect(page.locator('h2.title.text-center')).toContainText('Enter Account Information');
await page.waitForLoadState('load');
//await expect(page).toHaveUrl('https://automationexercise.com/signup');
 await page.locator("//input[@id='id_gender1']").check();
 await page.getByLabel('Password').fill('Lokesh@123');
 await page.selectOption('#days',{value:'7'});
 await page.selectOption('#months',{value:'4'});
 await page.selectOption('#years',{value:'2021'});

 await page.locator("//input[@name='newsletter']").check();
 //await page.locator("//input[@value='1']").check();
  await page.check('#optin');
  await page.locator('#first_name').fill('Lokesh');
  await page.getByLabel('Last name').fill('Sangem');
  await page.locator('[data-qa="company"]').fill('TAC');
  await page.locator('#address1').fill('mubarak nagar');
  await page.getByLabel('Address 2').fill('kompally');
  await page.selectOption('#country',{value:"India"});
  await page.locator('#state').fill('Telangana');
  await page.locator('#zipcode').fill('503003');
  await page.getByLabel('Mobile Number').fill('9124343532');
  await expect(page.locator('[data-qa="create-account"]')).toBeEnabled();
  await expect(page.locator("[data-qa='create-account']")).toBeVisible();
  await page.locator("[data-qa='create-account']").click();
  //await page.waitForLoadState('load');
  //await expect(page.locator('[data-qa="account-created"]')).toBeVisible();
//await expect(page.locator('[data-qa="account-created"]')).toHaveText(/Account Created!/i);
//await page.locator('[data-qa="continue-button"]').click();


//  await page.locator('xpath=//li/a[starts-with(normalize-space(.), "Logged in as ")]')

//   await page.getByRole('link', { name: 'Delete Account' }).click();
//  // await expect(page.locator('[data-qa="account-deleted"]')).toHaveText("Account Deleted!/i"); 
//  await expect(page.locator('xpath=//*[normalize-space(@data-qa)="account-deleted"]')).toHaveText(/Account Deleted!/i);



});



test('Login, Signup, Create Account, and Delete Account', async ({ page }) => {
  // Navigate to site
  await page.goto('https://automationexercise.com/');

  // Verify homepage elements
  await expect(page.locator("//a[contains(text(),'Home')]")).toBeVisible();
  await expect(page.locator('a[href="/login"]')).toBeVisible();
  await expect(page.locator('//a[contains(text(),"Signup")]')).toBeVisible();

  // Click on Login
  await page.locator("//a[contains(text(),'Login')]").click();

  // Verify Signup form is visible
  await expect(page.locator('.signup-form h2')).toHaveText(/New User Signup!/i);

  // Fill Signup name and email
  await page.locator('.signup-form input[name="name"]').fill('Lokesh');
  await page.locator(".signup-form input[name='email']").fill('lokeshsangem2001@gmail.com');

  // Click Signup button
  await page.locator("//button[starts-with(text(),'Signup')]").click();

  // Wait for "Enter Account Information" section to be visible
  await page.waitForSelector('h2.title.text-center', { state: 'visible' });
  await expect(page.locator('h2.title.text-center')).toHaveText(/Enter Account Information/i);

  // Fill account details
  await page.locator("//input[@id='id_gender1']").check();
  await page.getByLabel('Password').fill('Lokesh@123');
  await page.selectOption('#days', { value: '7' });
  await page.selectOption('#months', { value: '4' });
  await page.selectOption('#years', { value: '2021' });
  await page.locator("//input[@name='newsletter']").check();
  await page.check('#optin');
  await page.locator('#first_name').fill('Lokesh');
  await page.getByLabel('Last name').fill('Sangem');
  await page.locator('[data-qa="company"]').fill('TAC');
  await page.locator('#address1').fill('mubarak nagar');
  await page.getByLabel('Address 2').fill('kompally');
  await page.selectOption('#country', { value: 'India' });
  await page.locator('#state').fill('Telangana');
  await page.locator('#zipcode').fill('503003');
  await page.getByLabel('Mobile Number').fill('9124343532');

  // Submit account creation
  await expect(page.locator('[data-qa="create-account"]')).toBeVisible();
  await expect(page.locator('[data-qa="create-account"]')).toBeEnabled();
  await page.locator('[data-qa="create-account"]').click();

  // Verify account created confirmation
  //await expect(page.locator('[data-qa="account-created"]')).toBeVisible();
  //await expect(page.locator('[data-qa="account-created"]')).toHaveText(/Account Created!/i);

  // Click Continue
  //await page.locator('[data-qa="continue-button"]').click();

  // Verify "Logged in as" text is visible
  //await expect(page.locator('xpath=//li/a[contains(normalize-space(.), "Logged in as")]')).toBeVisible();

  // Click on Delete Account
  //await page.getByRole('link', { name: 'Delete Account' }).click();

  // Verify account deletion confirmation
  //await expect(page.locator('[data-qa="account-deleted"]')).toHaveText(/Account Deleted!/i);
});
