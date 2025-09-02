import {test,expect} from '@playwright/test';


test.beforeAll(async()=>{
    console.log('this is beforeAll Hook');
})

test.afterAll(async()=>{
    console.log('this is afterAll Hook');
})

test.beforeEach(async()=>{
    console.log('this is beforeEach hook')
})

test.afterEach(async()=>{
    console.log('this is afterEach hook');
}
    )
//Grouping the tests.

test.describe('Group 1',()=>{
test("Test1",async({page})=>{
    console.log("this is test 1...");
})

test("Test2",async({page})=>{
    console.log("this is test 2...");
})
});

test.describe('Group 2',()=>{

  test('Test 3', async({page})=>{
    console.log('this is test 3...');
  });

  test('Test 4', async ({ page }) => {
    console.log('this is test 4...');
  });

});
