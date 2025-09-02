import {test,expect} from '@playwright/test'

//only
test.only('test1',async({page})=>{
    await page.goto('');
   console.log('this is test1');
})
//skip
test.skip('test2 ',async({page})=>{
console.log('this is test2');
});

test('test3',async ({page,browserName})=>{
    console.log('this is test3'); 
    if(browserName==='chromium'){
        test.skip();
    }
})

//fixme 
test('test4',async({page})=>{
    test.fixme();
    console.log('this is test4..');
});


//fail 
test('test5',async({page})=>{
    test.fail(); //expected
    console.log('this is test5.....');
    expect(1).toBe(1);//actual //it passing.
    //but the thing is ,if both exp & actual is failed then test pass.
});

test('test6',async({page,browserName})=>{
    console.log('this is test6....');
    if(browserName==='chromium'){ //actual
        test.fail(); //expected
    }
    
   
    console.log('this is test5...')
} )

//slow annotation
test('test7',async({page})=>{
    test.slow(); //it will slow down the timing to 3x to the default timing.
    
    console.log('this is test7...');
    await page.goto('https://www.demoblaze.com/index.html');
    
})
