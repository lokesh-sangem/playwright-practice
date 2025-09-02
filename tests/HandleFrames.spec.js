import { test } from '@playwright/test';

test('frames' ,async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/");
// to find total frames we use page.frames that returns array of frames.
const allframes = await page.frames();
console.log("All frames length is: ",allframes.length);

//approach 1: using name or url of the page.
// in page.frame() method we can pass url or name inside it. we cant pass locator.

// note 2: if u want to locate the frame using locator u must use page.frameLocator()

//approach 1: using name or url
//const frame1=await page.frame('name'); //if name is present
const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
//await frame1.locator('#id1').fill("Lokesh");
await frame1.fill("[name='mytext1']","Lokrsh");

await page.waitForTimeout(5000);


//appraoch 2 -using frame locator
const inputbox=await page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']");
inputbox.fill("Hello");
await page.waitForTimeout(5000);
});

