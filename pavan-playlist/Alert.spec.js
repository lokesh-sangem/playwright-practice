import { expect, test } from '@playwright/test';

test.skip("Alert with OK",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
   //Enabling alert handling.
    page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('alert');
    expect(dialog.message()).toContain('I am an alert box!');
    await dialog.accept();
    });

    await page.click('//button[normalize-space()="Alert"]');
    page.waitForTimeout(500);
    
})


test('Conformation Dialog-Alert with OK and Cancel',async ({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
//Enabling dialog window handler.
page.on('dialog',async dialog =>{
  expect(dialog.type()).toContain('confirm'); 
  expect(dialog.message()).toContain('I am an alert box!');
   //await dialog.accept(); //close by using OK button.
   await dialog.dismiss();
})
await page.click("//button[normalize-space()='Confirm Box']");

await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed OK!')
await page.waitForTimeout(5000);

    });

   test('Prompt Dialog',async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
//Enabling dialog window handler.
page.on('dialog',async dialog =>{
    expect(dialog.type()).toContain('prompt');
    expect(dialog.message()).toContain('Please enter your name:');
    expect(dialog.defaultValue()).toContain('Harry Potter');
    await dialog.accept('John'); //close by using ok button.
    //await dialog.dismiss();
})
    await page.click('//button[normalize-space()="Confirm Box"]');
    await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello John! How are you today');
    await page.waitForTimeout(2000);
   }) 



