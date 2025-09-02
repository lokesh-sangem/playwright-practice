import { test as base, expect } from '@playwright/test';


var userid;

const test = base.extend({
  request: async ({ playwright }, use) => {
    const request = await playwright.request.newContext({
      baseURL: 'https://reqres.in/api',
      extraHTTPHeaders: {
        'Accept': 'application/json',
        'x-api-key': 'reqres-free-v1'
      }
    });
    await use(request);
    await request.dispose();
  },
});



//we will take help of request fixture while making api request,where as in web we take page fixture.
test("Get users",async({request})=>{
const response=await request.get('https://reqres.in/api/users?page=2');
console.log(await response.json());
expect(response.status()).toBe(200);
})


test("Create User",async ({request})=>{
const response = await request.post('https://reqres.in/api/users',{
data:{
    "name":"kumar",
    "job":"trainer"
,
headers:{
"Accept":"application/json"
}
}});
console.log(await response.json());
expect(response.status().toBe(201));

var res= await response.json();
userid=res.id;
console.log("THe userid:",userid);

})

test("Update User",async ({request})=>{
const response =await request.put('https://reqres.in/api/users/'+userid,
    {data:{
       "name":"Kumar",
       "job":"Engineer" 
    },
    headers:{
        "Accept":"application/json"
    }
});
console.log(await response.json());
expect(response.status()).toBe(200);
})

test("Delete User",async({request})=>{
const response=await request.delete(`https://reqres.in/api/users/${userid}`);
await expect(response.status()).toBe(204);
} );