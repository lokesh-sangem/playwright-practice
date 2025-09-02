
const {test,expect} = require('@playwright/test');

test.only("Autosuggestion",async({page})=>{
await page.goto("https://www.google.com/");
await page.locator("textarea[name='q']").type("Mukesh Otwani");

await page.waitForSelector("//li[@role='presentation']");
//await page.keyboard.press("ArrowDown");
//await page.keyboard.press("ArrowDown");
 const elements=await page.$$("//li[@role='presentation']");
for(let i=0;i<elements.length;i++){
     const text=await elements[i].textContent();
     await page.waitForTimeout(1000);
    if(text.includes("api testing")){
      await elements[i].click();
      console.log(elements[i]);
      break;
    }
 
}

});