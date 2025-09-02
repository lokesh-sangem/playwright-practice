import {test,expect} from '@playwright/test';


test("Dealing with uploading",async({page})=>{
    await page.goto("https://www.foundit.in/");
    await page.
})

test("Single file",async ({page})=>{
    await page.goto("https://www.foundit.in/");
    await page.waitForSelector('.mqfihd-upload');
    await page.locator('.mqfihd-upload').click();

    await page.locator('#file-upload').setInputFiles('tests/uploadFiles/resume_nidhi_rajurkar.pdf');
    await page.waitForTimeout('#file-upload').setInputFiles('tests/uploadFiles/resume_pradeep_gorla.pdf');
    await page.waitForTimeout(5000);
});

test.only('Uploading multiple files',async({page})=>{
    await page.goto("https://www.foundit.in/");
    await page.waitForSelector('#filesToUpload');
    await page.locator('#filesToUpload').setInputFiles(['tests/uploadFiles/resume_pradeep_gorla.pdf','tests/uploadFiles/resume_nidhi_rajurkar.pdf']);
    
    await page.waitForTimeout(3000);
    await page.locator('')
})

test.only('Multiple file uplaoding',async({page})=>{
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
    await page.waitForTimeout(2000);
//    await page.waitForSelector('')

await page.locator('#fileList').setInputFiles(['tests/uploadFiles/resume_pradeep_gorla.pdf','tests/uploadFiles/resume_nidhi_rajurkar.pdf']);
await page.waitForTimeout(3000);
await expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('resume_pradeep_gorla.pdf');
await expect(await page.locator('#fileList li:nth-child(2)')).toHaveText('resume_nidhi_rajurkar.pdf');

await page.waitForTimeout(2000);
//removing files or to deselect the files.
await page.locator('#filesToUpload').setInputFiles([]);
//await page.locator("//ul[@id='fileList']/li").toHav
expect(await page.locator("//ul[@id='fileList']/li")).toHaveText('No Files Selected');
await page.waitForTimeout(2000);
})