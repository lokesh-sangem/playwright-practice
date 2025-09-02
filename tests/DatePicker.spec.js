import {test,expect} from '@playwright/test';

test("Date picker",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com");
    await page.fill('#datepicker','03/15/2024');
    await page.waitForTimeout(3000);
    //date picker 
    const year = "2024";
    const month = "March";
    const date="20"
    await page.click('#datepicker') //opens calendar
     while(true){
     const currentMonth=await page.locator("//span[@class='ui-datepicker-month']").textContent();
      console.log(currentMonth);
     const currentYear = await page.locator(".ui-datepicker-year").textContent();
     console.log(currentMonth);
     if(currentYear == year && currentMonth == month){
         break;
     }
    
     //await page.locator("//span[contains(text(),'Prev')]").click();
     
await page.locator("//span[contains(text(),'Next')]").click();
     }
    //date selection using loop
    const dates= await page.$$("//a[@class='ui-state-default']");
    for(const dt of dates){
        if(await dt.textContent() == date){
            await dt.click();
            break;
        }
    }

    //date selection - without loop 
await page.click(`//a[@class='ui-state-default'][text()='${date}']`);
await 

    await page.waitForTimeout(5000);
})