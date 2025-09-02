import {test,expect} from '@playwright/test';


test('single file',async ({page})=>{
    await page.goto("https://foundit.in/");
    await page.waitForSelector('.mqfihd-upload');
    await page.locator('.mqfihd-upload').click();
    
    await page.locator('#file-upload').setInputFiles('pavan-playlist\uploadFiles\testfile1.pdf');
    await page.waitForTimeout(5000)
})

test('Multiple files',async ({page})=>{
    await page.goto("https://foundit.in/");
    await page.waitForSelector('.mqfihd-upload');
    await page.locator('.mqfihd-upload').click();

    await page.locator('#file-upload').setInputFiles(['pavan-playlist\uploadFiles\testfile1.pdf','pavan-playlist\uploadFiles\testfile2.pdf']);
    await page.waitForTimeout(4000);

    expect(await page.locator())
    await page.locator('#fileList li:nth-child(1)').toHaveText('testfile1.pdf');
    await page.locator('#fileList li:nth-child(1)').toHaveText('testfile2.pdf');

    await page.waitForTimeout(3000);
    //for removing the files.
    await page.locator('#filesToUpload').setInputFiles([]);
    await page.waitForTimeout(2000);

    expect(await page.locator('#fileList li:nth-child(1)')).toHaveText("No Files Selected");

    await page.waitForTimeout(3000);
});

