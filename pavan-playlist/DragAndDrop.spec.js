import {test,expect} from '@playwright/test'

test("Drag and Drop", async({page})=>{
    await page.goto("https://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html");
    const rome =await page.locator('#box6');
    const italy=await page.locator('#box106');

   
    //Approach 1
    await rome.hover();
    await page.mouse.down();

    await italy.hover();
    await page.mouse.up();
   
    //Approach 2
    await rome.dragTo(italy);

    //washington --> us
    const washington = await page.locator('#box3');
    const usa = await page.locator('#box103');

    await washington.dragTo(usa);
    await page.waitForTimeout(5000);
})