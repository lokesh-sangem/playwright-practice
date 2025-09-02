import {test,expect} from '@playwright/test';

test('navigate to login page',async({page})=>{
await page.goto('http://example.com');
await expect(page).toHaveTitle('Example Domain');
});

// test.describe('Login Suite',()=>{
// test
    
// })

test.beforeEach(async({page})=>{
    await page.goto('http://localhost:4200/');
    await page.getByText('Forms').click();
    await page.getByText('Form Layouts').click();

});

test('Locator syntax rules',async({page})=>{
    //by Tag name
    page.locator('input')
    //by Id
    page.locator('#inputEmail1')
    //by class value
    page.locator('.shape-rectangle')

// by Attribute 
    page.locator('[placeholder="Email"]')

})