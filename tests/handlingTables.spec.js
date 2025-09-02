import {test,expect} from '@playwright/test';

test('Handling tables',async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com");
const table=await page.locator("table#productTable");
//how to extract total number of rows and columns.
//thead/tr/th
//1) total number of rows and columns.
const columns=await table.locator('thead tr th');
console.log("Number of columns:",await columns.count());


const rows=await table.locator('tbody tr');
console.log("Number of columns:",await rows.count());
expect(await columns.count()).toBe(4);
expect(await rows.count()).toBe(5);

//2) select check box for product (4)
//if u want to select particular product from the table.
const matchedRow = rows.filter({
    has:page.locator('td'),
    hasText:'Smartwatch'
})
await matchedRow.locator('input').check();


//3) select multiple products by re-usable function.
//if u want to select multiple products then use this.

 await  selectProduct(rows,page,'Smartphone')
 await selectProduct(rows,page,'Laptop')
 await selectProduct(rows,page,'Tablet')

 //4) print all product details using loop.
 for(let i=0;i<await rows.count();i++){
    const row = rows.nth(i);
    const tds= row.locator('td');
  for(let j=0;j<await tds.count()-1;j++){
    console.log(await tds.nth(j).textContent());
  }
}
await page.waitForTimeout(5000);
})


async function selectProduct(rows,page,name){
const matchedRow=rows.filter({
    has:page.locator('td'),
    hasText: name
})
await matchedRow.locator('input').check();
}

//5th requirement .
//read data from all the pages in the table.
const pages=await page.locator('.pagination li a');
console.log('Number of pages in the table:',pages.count());

for(let p=0;p<await pages.count();p++){
  if(p>0){
    await pages.nth(p).click();
  }
}


// test("Handling tables2",async({page})=>{
//     await page.goto("https://testautomationpractice.blogspot.com");
//     const columns=await page.locator("table#productTable thead tr th");
//     await columns.count();

//    const rows = await page.locator("table#productTable tbody tr");
//    console.log(rows.count());


// })



