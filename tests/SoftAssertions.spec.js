import {test,expect} from '@playwright/test';


//hard assertions - if one fails, test stops execution 
//soft assertions - if one fails,test continues execution

test('Soft Assertions',async({page})=>{
await page.goto("https://www.demoblaze.com/index.html")
//hard assertions
await expect(page).toHaveTitle('STORE');
await expect(page).toHaveURL('https://www.demoblaze.com/index.html');
await expect(page.locator("//a[@id='nava']")).toBeVisible();

//SOFT ASSERTION
await expect.soft(page).toHaveTitle('STORE123');
await expect.soft(page).toHaveURL('https://www.demoblaze.com/index.html');
await expect.soft(page.locator('.navbar-brand')).toBeVisible();

})

