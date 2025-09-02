import {test,expect} from '@playwright/test';


test.skip('Alerts',async({page})=>{
    await page.goto("testautomationpractice.blogspot.com");
    await page.waitForTimeout(5000);
    // note : inorder to work with alerts we need to register the dialog handler.
    //enabling alert handling.
    page.on('dialog',async dialog =>{
      expect(dialog.type()).toContain('alert');
      expect(dialog.message()).toContain('I am an alert box!');
      await dialog.accept();
    })

    await page.click('//button[normalize-space()="Alert"]');
    
    page.waitForTimeout(5000);

})

test('Confirmation Dialog. alert with ok and cancel.',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(5000);
    // note : inorder to work with alerts we need to register the dialog handler.
    //enabling alert handling.
    //Enabling dilog window handler.
   page.on('dialog', async dialog =>{
    expect(dialog.type()).toContain('confirm')
    expect(dialog.message()).toContain('Press a button!');
    await dialog.accept(); //close by using ok button.
    //await dialog.dismiss(); // for canceling we use this button.

   })
    await page.click("//button[normalize-space()='Confirm Box']");
     await expect(page.locator('//p[@id="demo"]')).toHaveText("You pressed OK!")
    page.waitForTimeout(5000);

})

test.only('Prompt Alert.alert with ok and cancel.',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(5000);
    // note : inorder to work with alerts we need to register the dialog handler.
    //enabling alert handling.
    //Enabling dilog window handler.
   page.on('dialog2',async dialog =>{
    expect(dialog.type()).toContain('prompt')
    expect(dialog.message()).toContain('Please enter your name:')
    expect(dialog.defaultValue()).toContain('Harry Potter')
    await dialog.accept('John');
   })
    await page.click("//button[normalize-space()='Prompt Alert']");
    

    await expect(page.locator("//p[@id='demo']")).toHaveText("Hello John! How are you today?");
    page.waitForTimeout(5000);

})

