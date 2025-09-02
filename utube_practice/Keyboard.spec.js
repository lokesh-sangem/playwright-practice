

const {test,expect} = require('@playwright/test');

test.skip("keyboard functions",async ({page})=>{
await page.goto("https://www.google.com/");
await page.locator('//textarea[@name="q"]').focus();
await page.locator("textarea[name='q']").fill("Mukesh Otwani!",{delay:3000});
//await page.keyboard.press("Enter");
await page.keyboard.press("Arrowleft");
await page.keyboard.down("Shift");
for(let i=0;i<6;i++){
await page.keyboard.press("Arrowleft");
}
await page.keyboard.up("Shift");
//await page.keyboard.press("Control+A"); 
await page.waitForTimeout(1000);//for windows
//await page.keyboard.press("Control+C");
await page.keyboard.press("Backspace"); 
await page.waitForTimeout(1000);
await page.keyboard.press("Control+V");

})

test.skip("Test case on keyboard",async ({page})=>{
await page.goto("https://www.google.com/");
await page.locator('//textarea[@name="q"]').focus();
await page.locator("textarea[name='q']").fill("Mukesh Otwani!",{delay:3000});
//await page.keyboard.press("Enter");
await page.keyboard.press("Arrowleft");
await page.keyboard.down("Shift");
for(let i=0;i<6;i++){
await page.keyboard.press("Arrowleft");
}
await page.keyboard.up("Shift");
//await page.keyboard.press("Control+A"); 
await page.waitForTimeout(1000);//for windows
//await page.keyboard.press("Control+C");
await page.keyboard.press("Backspace"); 
await page.waitForTimeout(1000);
await page.keyboard.press("Control+V");

})


test.only("Test case on search keyword lokesh",async ({page})=>{
    await page.goto("https://www.google.com/");
    await page.locator('textarea[name=q]').focus();
    await page.keyboard.press("Control+A");
    await page.locator('textarea[name=q]').fill("Lokesh Sangem!",{delay:3000});
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.down("Shift");
    for(let i=0;i<6;i++){
         await page.keyboard.press("ArrowLeft",{delay:200});
    }
   
    await page.keyboard.up("Shift");
   await page.keyboard.press("Backspace");  
    await page.waitForTimeout(1000);
    // await page.keyboard.press("Control+A");
    await page.waitForTimeout(1000);
    await page.keyboard.press("Control+C");
    await page.waitForTimeout(1000);
    await page.keyboard.press("Control+V");
    await page.waitForTimeout(1000);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(1000);

});


