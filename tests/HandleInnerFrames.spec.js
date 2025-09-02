import {test,expect} from '@playwright/test';

test('Handling innner frames',async ({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/");
//while handling frames ,we inspect particular frame --> we should copy link address.
const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});
await frame3.fill("//input[@name='mytext3']","Lokesh2");

//nested frame
const childFrames = await frame3.childFrames(); // it will return all the child frames present insdide the frame3.
console.log(childFrames);
//span[normalize-space()='Hi, I am the UI.Vision IDE']
await childFrames[0].locator("//[@id='i5']/div[3]/div").check();
await page.waitForTimeout(5000);


})