const {test,expect} = require("@playwright/test");

test('Test Case1:Login', async({page})=>{
    await page.goto("https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login");
    await page.getByRole('button',{name:'Home'}).click();
    await page.locator("//div[@class='center']/button[contains(text(),'Customer Login')]").click();
    await page.selectOption('#userSelect',{value:'2'});
    await page.getByRole('button',{name:'Login'}).click();


} )

test('Test case2:Deposit amount and logout',async({page})=>{
    await page.goto("https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login");
    await page.getByRole('button',{name:'Home'}).click();
    await page.locator("//button[contains(text(),'Customer Login')]").click();
    await page.selectOption('[name="userSelect"]',{value:'4'});
    await page.locator("//button[contains(text(),'Login')]").click();
    await page.selectOption('#accountSelect',{label:'1010'});
    await page.getByRole('button',{name:'Deposit'}).click();
    await page.getByPlaceholder('amount').focus();
    await page.getByPlaceholder('amount').fill('10000');
    // await page.locator('button.btn btn-default',{ hasText: 'Deposit' }).click();
    //await page.getByRole('button',{name:'Deposit'}).click();
    await page.locator("//button[contains(@class, 'btn') and contains(@class, 'btn-default') and contains(., 'Deposit')]").click();
    await expect(page.locator("//span[contains(.,'Deposit')]")).toHaveText('Deposit Successful');
   await page.locator("//button[contains(text(),'Logout')]").click();

});

test('Test case3:WithDraw amount',async({page})=>{
await page.goto("https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login");
await page.getByRole('button',{name:'Customer Login'}).click();
await page.selectOption('#userSelect',{label:'Albus Dumbledore'});
await page.locator("//button[@type='submit']").click();
await page.locator("//button[contains(text(),'Withdrawl')]").click();
await page.getByPlaceholder('amount').focus();
//const withdrawamount=await page.getByPlaceholder('amount').fill("200");
// await page.locator("//button[@type='submit' and text()='Withdraw']").click();
const balanceText = await page.locator('div.center strong.ng-binding').nth(1).innerText();
const balance = parseFloat(balanceText.replace(/[^0-9.]/g, ''));
 const withdrawamount=await page.getByPlaceholder('amount').fill("200");
if(balance>0 && balance >=withdrawamount){
   
    await page.locator("//button[@type='submit' and text()='Withdraw']").click();
await expect(page.locator('span.error.ng-binding')).toHaveText('Transaction successful');
console.log("Withdrawl successful");
}
else{
    await page.locator("//button[@type='submit' and text()='Withdraw']").click();
    await expect(page.locator('span.error.ng-binding')).toHaveText(/Transaction Failed/);
    //console.log("Insufficient balance, withdrawal not allowed.");
    console.log("In sufficient balance");
}
});


test.only("Check Transactions",async({page})=>{
    await page.goto("https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login");
    await page.getByRole('button',{name:'Home'}).click();
    await page.getByRole('button',{name:'Customer Login'}).click();
    await page.selectOption("#userSelect",{label:'Albus Dumbledore'});
    await page.locator("//button[contains(text(),'Login')]").click();
    await page.locator("//button[contains(text(),'Transactions')]").click();
    await page.waitForSelector('button.btn',{state:'visible'});
    await page.getByRole('button',{name:'Back'}).click();
    await page.getByRole('button',{name:'Logout'}).click();
})


test("Fill the dates:",async({page})=>{
    await page.goto("https://www.globalsqa.com/angularJs-protractor/BankingProject/#/listTx");
    await page.locator("//input[@type='datetime-local'][1]").fill('2025-07-02T13:24:20');
    await page.locator("//input[@type='datetime-local'][2]").fill('2025-07-02T13:24:20');
})







