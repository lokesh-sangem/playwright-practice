import {test,expect} from '@playwright/test';

test("date picker",async ({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
await page.locator('//input[@id="datepicker"]').fill('06/09/2023');
await page.waitForTimeout(3000);
await page.locator('//input[@id="txtDate"]').fill('08/09/2024');

//date picker 
const date="31";
const month = "August";
const year = "2025";

await page.click("#datepicker"); //opens calendar
 while(true){
  const currentMonth=(await page.locator(".ui-datepicker-month").textContent()).trim();
const currentYear= (await page.locator(".ui-datepicker-year").textContent()).trim();
 if(currentYear == year && currentMonth == month){
   break; 
 }
 if(parseInt(currentYear)<parseInt(year) || (currentYear === year) && new Date(`${currentMonth} 1,2000`)){
await page.locator("a[title='Next']").click(); //Next button is clicked.
 } 
else{
    await page.locator("a[title='Prev']").click();
}
 
// await page.locator("a[title='Prev']").click(); // previous button is clicked.
}

const dates=await page.$$("//tbody/tr/td/a");
//date selection using loop.
for(const dt of dates){
    if(await dt.textContent()==date){
       await dt.click(); 
       break;
    }
}

//date selection without loop
//a[contains(text(),19)]
await page.click(`//a[@class='ui-state-default'][text()='${date}']`);
await page.waitForTimeout(5000);
});

