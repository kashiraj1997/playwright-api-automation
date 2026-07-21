import {test,expect} from '@playwright/test';
import { request } from 'node:http';


test(`GET /users returns list of users`,async ({request})=>{
    const response = await request.get('/users');
    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('id');
    expect(users[0]).toHaveProperty('name');
    expect(users[0]).toHaveProperty('email');
})