import { test } from '@playwright/test';

test('Handle Dropdown',async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/");
   //Multiple ways to select elements from dropdown.
   //selection of dropdown can be done in 3 ways
  
    
    //1. select by label
   //await page.locator("#country").selectOption({label:"India"});//label visible text.
   await page.selectOption('#country',{label:"India"});
   //await page.waitForTimeout(5000);
     //2.select by value
   //await page.locator("#country").selectOption({value:"india"});
   // await page.waitForTimeout(5000);
   //3.select by index
    //await page.locator("#country").selectOption({index:9});
   
    //Assertions 
    //1) check number of options in dropdown - Approach 1
    // const options =  page.locator('#country option');
    // await expect(options).toHaveCount(10);

    await expect(page.locator('#country option')).toHaveCount(10);

//2) check number of options in dropdown - Approach 2
const options2 = await page.$$('#country option');
console.log("Number of options are: ",options2.length);
   await page.waitForTimeout(5000);
   await expect(options2.length).toBe(10);

   //3) check presence of value in the dropdown.- Approach 1
   const content=await page.locator('#country').textContent();
   await expect(content).include("India").toBeTruthy();
    // 4) check presence of value in the dropdown.- Approach 2 -using looping statement.
    const optionss =  await page.$$('#country option');
    let status =false;
    for(const option of optionss){
        let value=await option.textContent();
        if(value.includes('France')){
            await page.selectOption('#country',value);
            status=true;
            break;
        }
 
    }
    expect(status).toBeTruthy();
    await page.waitForTimeout(5000);

     
})

//38:00