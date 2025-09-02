import { test } from '@playwright/test';

test('LocatemultipleElements',async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    const links = await page.$$('a');

    for(const link of links){
        const linkText = await link.textContent();
        console.log(linkText);
    }


})

test.only('Accessing Product Names',async({page})=>{
await page.goto("https://www.demoblaze.com/index.html");
 page.waitForSelector("//div[@id='tbodyid']//div//h4/a");
const products = await page.$$("//div[@id='tbodyid']//div//h4/a");
for(const product of products){
const text= await product.textContent();  
console.log(text);
}
})



