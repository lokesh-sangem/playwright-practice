// const{test,expect} = require('@playwright/test');
import { test } from '@playwright/test';
 
test("Manager Login",async({page})=>{
    await page.goto("https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login");
    await page.getByRole('button',{hasText:'Home'});
    await page.locator("//button[contains(text(),'Manager')]").click();
    await page.getByRole('button',{ name: 'Customers'}).click();
    //await page.getByPlaceholder('Search Customer').toBeVisible({})
    await page.waitForSelector('input[placeholder="Search Customer"]',{state:'visible'});
    await page.waitForTimeout(2000);
    await page.getByRole('button',{name:'Open Account'}).click();
    await page.waitForTimeout(2000);
    await page.selectOption('#userSelect',{value:"2"});
    await page.selectOption('#currency',{value:"Rupee"});
    await page.waitForTimeout(2000);

    await page.locator("//button[@type='submit']").click();

    await page.locator("//button[contains(text(),'Add Customer')]").click();
    await page.getByPlaceholder("First Name").fill("Lokesh");
    await page.getByPlaceholder("Last Name").fill("Sangem");
    await page.getByPlaceholder("Post Code").fill('502121');
    await page.locator("//button[@type='submit']").click();

});

test.only("Search and delete customer",async({page})=>{
    await page.goto("https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login");
    await page.getByRole('button',{hasText:'Home'});
    await page.locator("//button[contains(text(),'Manager')]").click();
    await page.getByRole('button',{ name: 'Customers'}).click();
    //await page.getByPlaceholder('Search Customer').toBeVisible({})
    await page.waitForSelector('input[placeholder="Search Customer"]',{state:'visible'});
    await page.waitForTimeout(2000);
    await page.getByPlaceholder("Search Customer").fill("Ron");
    await page.waitForTimeout(2000);
    await page.waitForSelector("//tr[td[text()='Ron'] and td[text()='Weasly']]",{state:'visible'});
    await page.waitForTimeout(2000);
    await page.getByPlaceholder("Search Customer").fill('',{delay:2000});

    await page.locator("//tr[td[text()='Albus'] and td[text()='Dumbledore']]//button[text()='Delete']").click();
    await page.waitForTimeout(1000);


});