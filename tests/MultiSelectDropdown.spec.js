const {test,expect} = require('@playwright/test');


test('Handle Dropdown',async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/");
    //select multiple options from multi select dropdown.
   await page.selectOption('#colors',['Blue','Red','Yellow']);
    //Assertions
    //1)check normalize.of options in dropdown.
    // const options =await page.locator('#colors option');
    // const options = await page.$$('#colors option');
    // console.log("options:",options.length);
    
    // console.log("Number of options are: ",options.length);
    // await expect(options.length).toHaveCount(7);
    // await page.waitForTimeout(5000);
   // await expect(options.length).toBe(7);

   //check presence of value in the dropdown.
   await page.waitForTimeout(5000);
   const content=await page.locator('#colors').textContent();
   await expect(content.includes('Red')).toBeTruthy();
   await expect(content.includes('Black')).toBeFalsy();
   

})