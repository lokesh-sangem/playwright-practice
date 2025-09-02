import { expect, test } from '@playwright/test';

// test('test1',async({page})=>{
//     console.log('this is test1');
// })

// test.only('test2',async({page})=>{
//     console.log('this is test2');
// })

// test.skip('test3',async({page})=>{
// console.log();
// })

// test('test4',async({page,browserName}) =>{
// console.log('this is test3');
// if(browserName ==='chromium'){
//     test.skip()
// }

// })

//fixme 
test.fixme('test 5',async ({page})=>{
    console.log('hello');
});

test('test6',async({page})=>{
    console.log('hello');
    test.fixme();
})

//fail annotation
test.fail('test5',async({page})=>{
   console.log('this is test 5'); 
   expect(1).toBe(1); //actual
})

test('test 6',async({page,browserName})=>{
    console.log('this is test6...');
    if(browserName==='firefox'){
      test.fail(); //exp
    }
    
    
    // expect(1).toBe(2);
})

test('test 7 ',async({page})=>{
test.slow();
await page.goto('https://www.demoblaze.com/index.html');
console.log('this is test7..');
})


