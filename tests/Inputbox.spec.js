import {test,expect} from '@playwright/test';


test('Handle input box ',async({page})=>{
    
    page.goto('https://itera-qa.azurewebsites.net/home/automation');
    //input box -firstname

    await expect(await page.locator("//input[@id='name']")).toBeVisible();
    await expect(await page.locator("//input[@id='name']")).toBeEmpty();
    await expect(await page.locator("//input[@id='name']")).toBeEditable();
    await expect(await page.locator("//input[@id='name']")).toBeEnabled();
    // await page.locator("//input[@id='name']").fill("John");
    
   await page.fill("//input[@id='name']","John");
    //await page.waitForTimeout(3000);

    await page.waitForTimeout(5000); //pausing the execution for 5 seconds

    //clear the 
} )

