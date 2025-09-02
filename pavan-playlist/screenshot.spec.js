import {test,expect} from '@playwright/test';

test.only('page screenshot',async ({page})=>{
    await page.goto('https://demo.opencart.com/');
    await page.screenshot({path:'pavan-playlist\screenshots'+Date.now()+'HomePage.png'})
});

test.only('Full Page screenshot',async ({page})=>{
 await page.goto('https://demo.opencart.com/');
 await page.screenshot({path:'pavan-playlist\screenshots'+Date.now()+'FullPage.png',fullPage:true});
});

test("Element screenshot",async ({page})=>{
await page.goto('https://demo.opencart.com/');
await page.locator('//*[@id="content"]/div[2]/div[1]/form/div').screenshot({path:'pavan-playlist\screenshots'+Date.now()+'Mackbook.png',fullPage:true})
});