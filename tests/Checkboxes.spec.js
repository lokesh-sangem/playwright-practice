import {expect,test} from '@playwright/test';


test('Handle Checkboxes',async({page})=>{
await page.goto("https://itera-qa.azurewebsites.net/home/automation");
//checkboxes
await page.locator("//input[@id='monday' and @type='checkbox']").check();
expect(await page.locator("//input[@id='monday' and @type='checkbox']")).toBeChecked();
expect(await page.locator("//input[@id='monday' and @type='checkbox']").isChecked()).toBeTruthy();
expect(await page.locator("//input[@id='sunday' and @type='checkbox']").isChecked()).toBeFalsy();
await page.waitForTimeout(5000);
//how to handle multiple checkboxes
const checkboxLocators  = ["//input[@id='monday' and @type='checkbox']",
    "//input[@id='sunday' and @type='checkbox']",
    "//input[@id='saturday' and @type='checkbox']"
];

await page.waitForTimeout(5000);
for(const locator of checkboxLocators){ //select multiple checkboxes
   await page.locator(locator).check(); 
}
await page.waitForTimeout(5000);
for(const locator of checkboxLocators){ //unselect multiple checkboxes which are alerady selected.
    if(await page.locator(locator).isChecked()){
    await page.locator(locator).uncheck();
    }

}
await page.waitForTimeout(5000);


})