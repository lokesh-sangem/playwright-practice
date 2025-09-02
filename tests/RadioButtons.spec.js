import {test,expect} from '@playwright/test';

//how to handle checkboxes and radio buttons

test('handle radio button',async({page})=>{
await page.goto('https://itera-qa.azurewebsites.net/home/automation');
//radio button
await page.locator("//input[@value='option2']").check(); //male readio button
await expect(page.locator("//input[@value='option2']")).toBeChecked();
//another approach to verify radio button is checked
await expect(await page.locator("//input[@value='option2']").isChecked()).toBeTruthy(); //it returs boolean value

await expect(await page.locator("//input[@value='option1']").isChecked()).toBeFalsy(); //it returs boolean value


await page.waitForTimeout(5000);//pausing the code for 5 seconds

})