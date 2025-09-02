import { expect, test } from '@playwright/test';


test("Home Page", async({page})=>{

    //here async returns a promise so we need to await it
    await page.goto('https://www.demoblaze.com/index.html');
    await page.waitForTimeout(5000);
   const pageTitle = page.title();
   console.log('Title of the page: ',pageTitle);
   await expect(page).toHaveTitle('STORE');

   const pageUrl = page.url();
   console.log("URL of the page: ", pageUrl);
  await  expect(page).toHaveURL('https://www.demoblaze.com/index.html');
  await page.close(); // to close the page we use this method.
})

//locating elements in playwright










