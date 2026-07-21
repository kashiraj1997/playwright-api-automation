import {test,expect} from '@playwright/test';


test(`POST /users create a new user`, async({request})=>{
    const payload ={
        name: "Muhammad Nissar",
        email: "smn@test.com",
        username: "smnissar"
    }

    const response = await request.post('/users',{
        data:payload
    });

    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    expect(responseBody).toMatchObject(payload);
    expect(responseBody).toHaveProperty('id');
    expect(responseBody.name).toBe(payload.name);
    expect(responseBody.email).toBe(payload.email);
});


test(`POST /users with invalid data`,async ({request})=>{
  const invalidPayload ={
    email:"invalid@test.com"
  }
  const response = await request.post('/users',{
    data:invalidPayload
  });
  expect(response.status()).toBe(201);
  
})
