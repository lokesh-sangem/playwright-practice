
const {test,expect} = require('@playwright/test');

// test("Verify file upload",async({page})=>{
// await page.goto('https://the-internet.herokuapp.com/upload');
// await page.locator('//input[@id='file-upload']').setInputFiles('');
// await page.getByRole();
// await page.locator('//input[@id="file-submit"]').click();
// })


test.only("Verify the file upload",async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload');
    // await page.locator('//input[@id="file-upload"]').setInputFiles('C:/Users/lokes/OneDrive/Desktop/Dailychores.pdf');
    // await page.locator()
    await page.locator('#file-upload').setInputFiles('C:/Users/lokes/OneDrive/Desktop/Lokesh_java_backend_dev_1yr.pdf');
    await page.locator('#file-submit').click();
    await expect(page.locator('//h3[text()="File Uploaded!"]')).toHaveText('File Uploaded!');
    
}

)