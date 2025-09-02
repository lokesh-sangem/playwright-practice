import { expect, test } from '@playwright/test';


test("Mouse Double click",async ({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
const btnCopy=await page.locator('//button[text()="Copy Text"]');
//double click
await btnCopy.dblclick();

const result =await page.locator("//input[@id='field2']");

await expect(result).toHaveValue('Hello World!');
await page.waitForTimeout(3000);
});