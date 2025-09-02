import {test,expect} from '@playwright/test';

test("Keyboard actions",async({page})=>{
await page.goto("https://gotranscript.com/text-compare");
const source=await page.locator('[name="text1"]').fill("Welcome to automation");
//Ctrl+A
await page.keyboard.press('Control+A');
//Ctrl+C
await page.keyboard.press('Control+C');
//tab
await page.keyboard.down('Tab');
await page.keyboard.up('Tab');
//Ctrl+V
await page.keyboard.press('Control+V');
await page.waitForTimeout(2000);
//press compare button
await page.locator("//button[@id='recaptcha']").click();
//07:12

})

