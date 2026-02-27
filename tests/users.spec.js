// tests/users.spec.js
// Tests for /users endpoint

const { test, expect } = require('@playwright/test');
const { ApiHelper } = require('../utils/apiHelper');

const BASE = 'https://jsonplaceholder.typicode.com';

test.describe('Users API Tests', () => {

  let api;

  test.beforeEach(({ request }) => {
    api = new ApiHelper(request);
  });

  test('TC017 - GET /users returns status 200', async () => {
    const res = await api.get(`${BASE}/users`);
    expect(res.status()).toBe(200);
  });

  test('TC018 - GET /users returns exactly 10 users', async () => {
    const res = await api.get(`${BASE}/users`);
    const data = await api.getJson(res);
    expect(data.length).toBe(10);
  });

  test('TC019 - User object has all required fields', async () => {
    const res = await api.get(`${BASE}/users/1`);
    const data = await api.getJson(res);
    ['id', 'name', 'username', 'email', 'phone', 'address'].forEach(field => {
      expect(data).toHaveProperty(field);
    });
  });

  test('TC020 - User email contains @ symbol', async () => {
    const res = await api.get(`${BASE}/users/1`);
    const data = await api.getJson(res);
    expect(data.email).toContain('@');
  });

  test('TC021 - User address contains city', async () => {
    const res = await api.get(`${BASE}/users/1`);
    const data = await api.getJson(res);
    expect(data.address).toHaveProperty('city');
    expect(data.address.city.length).toBeGreaterThan(0);
  });

  test('TC022 - GET /users/9999 returns 404', async () => {
    const res = await api.get(`${BASE}/users/9999`);
    expect(res.status()).toBe(404);
  });

  test('TC023 - All users have unique IDs', async () => {
    const res = await api.get(`${BASE}/users`);
    const data = await api.getJson(res);
    const ids = data.map(u => u.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  test('TC024 - All users have non-empty names', async () => {
    const res = await api.get(`${BASE}/users`);
    const data = await api.getJson(res);
    data.forEach(user => expect(user.name.length).toBeGreaterThan(0));
  });

});
