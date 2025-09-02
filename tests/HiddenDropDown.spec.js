import {test,expect} from '@playwright/test';


test("Hidden options dropdown",async ({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

await page.locator("[name='username']").fill('Admin');
await page.fill("[name='password']","admin123");
await page.locator("//button[normalize-space()='Login']").click();
await page.locator("//span[normalize-space()='PIM']").click();
//click on drop down. 
//await page.locator("//*[@id='app']/div[1]/div[2]")
//div[@class='oxd-select-text oxd-select-text--focus']//div[@class='oxd-select-text-input'][normalize-space()='-- Select --']

await page.locator("//div[6]//div[1]//div[2]//div[1]//div[1]//div[1]").click();
await page.waitForTimeout(5000);
const options = await page.$$("//div[@role='listbox']//span")
for(let option of options){
   const jobTitle=await option.textContent();
   //console.log(jobTitle);
   if(jobTitle.includes("QA Engineer")){
    await option.click();
    break;
   }
}
await page.waitForTimeout(5000);

})