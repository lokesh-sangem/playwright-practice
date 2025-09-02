import {test,expect} from '@playwright/test';

test("",async ({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
// to find total frames.
const allframes = await page.frames();
console.log("Number of frames",allframes.length);
   //appraoch 1:using name or url of the page.
    //const var=await page.frame('name'); //if name is present
//     const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
//    await frame1.fill("//input[@name='mytext1']","Hello");
//     await page.waitForTimeout(5000);

    //APPROACH 2 - using frame locator.
    const inputbox = await page.frameLocator('frame[src="frame_1.html"]').locator("[name='mytext1']");
    inputbox.fill("Hello");

})

// test("",async ({page})=>{
//     await page.goto("");
//     await page.frameLocator("");
//     await page.frame('frame-login');
// })

