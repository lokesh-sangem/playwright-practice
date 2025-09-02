import { test } from '@playwright/test';

test("Date picker", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
   // await page.fill('#datepicker','06/30/2025');
    await page.waitForTimeout(3000);
    //date picker 
    const year = "2025";
    const month ="August";
    const date="26";

    await page.click('#datepicker'); //opens calendar
    //await page.locator('.ui-datepicker-title').toHaveText('March');
    //await page.locator('.ui-datepicker-year').toHaveText(2023);
   while(true){
const currentYear=await page.locator('.ui-datepicker-year').textContent();
const currentMonth = await page.locator('.ui-datepicker-title').textContent();
//const todaysDate = await page.locator('//a[contains(text(),26)]').textContent();
if(currentYear == year && currentMonth == month){
 break;
}
//  await page.locator("//span[contains(text(),'Next')]").click();//clicking on next.
await page.locator('[title="Prev"]').click() //previous
   }
   const dates=await page.$$("//a[@class='ui-state-default']");
    //date selectio using loops.
//    for(const dt of dates){
//     if(await dt.textContent()==date){
//         await dt.click();
//         break;
//     }
//    }

//date selection -without loop.
 await page.click(`//a[@class='ui-state-default'][text()='${date}']`);

   await page.waitForTimeout(3000);

})