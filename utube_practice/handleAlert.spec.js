 const{test,expect} = require('@playwright/test');

 test("Handle Alert",async ({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
await page.locator("button[onclick='jsAlert()']").click();
await page.on('dialog',async (d)=>{
    expect(d.type()).toContain("alert")
    expect(d.message()).toContain("Iam a JS Alert")
    await d.accept()
})


 });

 test("Handle Confirm Box", async ({page})=>{
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
   page.on('dialog',async(d)=>{
    expect (d.type()).toContain("confirm")
    expect (d.message()).toContain("I am a JS Confirm");
    //await d.accept();
    await d.dismiss();
  })
  await page.locator("button[onclick='jsConfirm()']").click();
 })

test("Handle Alert2 -Alert",async({page}) =>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
page.on('dialog',async(d)=>{
  expect(d.type()).toContain("alert")
  expect(d.message()).toContain("I am a JS Alert")
  await d.accept()
})


await page.locator("button[onclick='jsAlert()']").click();


})


test("Handle Alert3-Confirm Box",async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  page.on('dialog',async(d)=>{
    expect(d.type()).toContain("confirm");
  expect(d.message()).toContain("I am a JS Confirm");
   await d.accept();

  })
  await page.locator("button[onclick='jsConfirm()']").click();
})

test("Handle Prompt ",async ({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
page.on('dialog',async(d)=>{
  expect(d.type()).toContain("prompt");
  expect(d.message()).toContain("I am a JS prompt");
  await d.accept("Lokesh");
})
//note: we need to call page.on() before clicking the button.
await page.locator("//button[@onclick='jsPrompt()']").click();
await page.waitForTimeout(5000)
})
