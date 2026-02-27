// tests/todos.spec.js
// Tests for /todos endpoint

const { test, expect } = require('@playwright/test');
const { ApiHelper } = require('../utils/apiHelper');

const BASE = 'https://jsonplaceholder.typicode.com';

test.describe('Todos API Tests', () => {

  let api;

  test.beforeEach(({ request }) => {
    api = new ApiHelper(request);
  });

  test('TC025 - GET /todos returns status 200', async () => {
    const res = await api.get(`${BASE}/todos`);
    expect(res.status()).toBe(200);
  });

  test('TC026 - GET /todos returns 200 todos', async () => {
    const res = await api.get(`${BASE}/todos`);
    const data = await api.getJson(res);
    expect(data.length).toBe(200);
  });

  test('TC027 - Todo object has id, title, completed fields', async () => {
    const res = await api.get(`${BASE}/todos/1`);
    const data = await api.getJson(res);
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('title');
    expect(data).toHaveProperty('completed');
  });

  test('TC028 - Todo completed field is boolean', async () => {
    const res = await api.get(`${BASE}/todos/1`);
    const data = await api.getJson(res);
    expect(typeof data.completed).toBe('boolean');
  });

  test('TC029 - Filter todos by userId returns correct results', async () => {
    const res = await api.get(`${BASE}/todos`, { userId: 1 });
    const data = await api.getJson(res);
    expect(data.length).toBeGreaterThan(0);
    data.forEach(todo => expect(todo.userId).toBe(1));
  });

  test('TC030 - POST /todos creates a new todo with 201', async () => {
    const res = await api.post(`${BASE}/todos`, {
      title: 'Write automation tests',
      completed: false,
      userId: 1
    });
    expect(res.status()).toBe(201);
    const data = await api.getJson(res);
    expect(data.title).toBe('Write automation tests');
    expect(data.completed).toBe(false);
  });

});
