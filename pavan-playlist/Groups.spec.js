import {test,expect } from '@playwright/test';

test.beforeAll(async()=>{
   console.log('this is before All hook') 
})

test.afterAll(async()=>{
    console.log('this is after All hook')
})

test.beforeEach(async()=>{
  console.log('this is beforeEach hook....');
})

test.afterEach(async()=>{
    console.log('this is afterEach hook...')
})

test.describe('Group1',()=>{

   test('Test1',async({page})=>{
    console.log("this is test1...");

})

test('Test2',async({page})=>{
    console.log("this is test2...");
    
})
});

test.describe('Group 2',()=>{

    test('Test3',async({page})=>{
    console.log("this is test1");
    
})

test('Test4',async({page})=>{
    console.log("this is test2");
    
})

})



test('Test33',async({page})=>{
    console.log("this is test3");
    await page.goto("");
})

test('Test44',async({page})=>{
    console.log("this is test4");
    await page.goto("");
})

test('Test5',async({page})=>{
    console.log("this is test5");
    await page.goto("");
})



