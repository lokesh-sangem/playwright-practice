
import { expect, test } from '@playwright/test';



test.skip('My First Test', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    // Your test assertions go here
});

test('My Second Test',async ({page})=>{
    await page.goto('https://www.wikipedia.org/');
    await expect(page.getByText('The Free Encyclopedia')).toBeVisible();
})

test("My third test ", async({page})=>{
 await page.goto("https://www.google.com");
 await expect(page.getByText('Google Search')).toBeVisible();
})


test('My Fourth Test', async({page})=>{
    await page.goto('https://github.com');
    await expect(page.getByRole('link',{name:'Sign up'})).toBeVisible();
})

// test('My fifth Test',async({page})=>{
//     await page.goto('https://stackoverflow.com');
//     await expect(page.getByText('Stack Overflow')).toBeVisible();
// })

test.beforeEach


