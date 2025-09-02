import { expect, test } from '@playwright/test';

test('Mouse Double Click',async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    
    //(//input[@id='datepicker'])[1]
    const btnCopy = await page.locator('//button[normalize-space()="Copy Text"]');
    //double click
    await btnCopy.dblclick();
    const f2=await page.locator("//input[@id='field2']");
    await expect(f2).toHaveValue("Hello World!");

    await page.waitForTimeout(5000);
})