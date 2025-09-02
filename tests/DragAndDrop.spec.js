import {test,expect} from '@playwright/test';

test("Drag and Drop",async({page})=>{
await page.goto("http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-3.html");
const rome = await page.locator("#box6");
const italy = await page.locator("#box106");

//Approach 1 
await rome.hover();
await page.mouse.down();

await italy.hover();
await page.mouse.up();

await page.waitForTimeout(5000);
//Approach 2
await rome.dragTo(italy);
await page.waitForTimeout(2000);
//washington to us
const washington=await page.locator('#box3');
const usa = await page.locator('#box103');
await washington.dragTo(usa);

await page.waitForTimeout(2000);

// await page.goto("http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-3.html");
// const rome1 = await page.locator("#box6");
// const italy1 = await page.locator("#box106");

// await rome1.hover();
// await page.mouse.down();

// await italy1.hover();
// await page.mouse.up();

// //approach 2 
// await rome1.dragTo(italy1);
// await page.waitForTimeout(2000);
// //approach 3 


// await page.waitForTimeout(2000);

})