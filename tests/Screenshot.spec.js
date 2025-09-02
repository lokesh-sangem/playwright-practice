import {test,expect} from '@playwright/test';

test.only('page screenshot',async ({page})=>{
    await page.goto('https://demo.opencart.com/');
    await page.screenshot({path:'tests\screenshots/'+Date.now()+'HomePage.png'});
    await page.screenshot({path:'HomePage.png'})
});

test.only('Full page screenshot',async({page})=>{
await page.goto("https://demo.opencart.com/");
await page.screenshot({path:'tests/screenshots/'+Date.now()+'FullPage.png',fullPage:true});
//if fullPage boolean is set to true then whole full page is captured
});

test.only('Element screenshot',async ({page})=>{
await page.goto("https://demo.opencart.com/");
await page.screenshot({path:'tests/screenshots/'+Date.now()+'FullPage.png'})
});

test.only('Element screenshot2',async ({page})=>{
    await page.goto("https://demo.opencart.com/");
    await page.locator("//*[@id='content']/div[2]/div[1]/form/div").screenshot({path:'tests/screenshots/'+Date.now()+'MacBook.png'});

})


test('Mouse hover',async ({page})=>{
    await page.goto('https://demo.opencart.com/')
   const desktops = await page.locator('//a[normalize-space()]="Desktops"]');
   const macbook=await page.locator('//a[normalize-space()="Mac (1)"]');
   //mouse hover
   await desktops.hover();
   await mackbook.hover();

   await page.waitForTimeout(5000);
})

