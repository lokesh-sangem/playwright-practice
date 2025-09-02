const{test,expect} = require('@playwright/test');

test('My First Test',async({page})=>{
 expect(12).toBe(12);
})

test('Chary Test',async({page})=>{
   expect(1000).toBe(1000);
})

test.skip('My Second Test',async function({page}){
expect(100).toBe(100);
})

test.skip('My Third Test',async function({page}){
expect(22).toBe(202);
})

test('Fourth Test',async ({page})=>{
expect(11).toBe(11);
});

test('My Fifth Test',async({page})=>{
    expect("Mukesh Ambani").toContain("Mukesh");
    expect(true).toBeTruthy();
});

test('My Sixth Test',async({page})=>{
expect("Mukesh Otwani").toContain("Otwani");
expect(true).toBeTruthy();
});

test.afterAll(async()=>{
expect(false).toBeFalsy();
});