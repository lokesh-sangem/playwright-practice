import { expect, test } from '@playwright/test';


test("test",async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    await page.getByRole('link',{name:'Log in'}).click();
    await page.locator('#loginname').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
    await page.getByRole('button',{name:'Log in'}).click();
    await expect(page.locator('#logout2')).toBeVisible();
})