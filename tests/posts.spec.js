// tests/posts.spec.js
// Tests for /posts endpoint — GET, POST, PUT, DELETE

const { test, expect } = require('@playwright/test');
const { ApiHelper } = require('../utils/apiHelper');

const BASE = 'https://jsonplaceholder.typicode.com';

test.describe('Posts API — CRUD Tests', () => {

  let api;

  test.beforeEach(({ request }) => {
    api = new ApiHelper(request);
  });

  // ── GET ALL ──────────────────────────────────────────
  test('TC001 - GET /posts returns status 200', async () => {
    const res = await api.get(`${BASE}/posts`);
    expect(res.status()).toBe(200);
  });

  test('TC002 - GET /posts returns array of 100 items', async () => {
    const res = await api.get(`${BASE}/posts`);
    const data = await api.getJson(res);
    expect(Array.isArray(data)).toBeTruthy();
    expect(data.length).toBe(100);
  });

  test('TC003 - GET /posts response has Content-Type JSON', async () => {
    const res = await api.get(`${BASE}/posts`);
    expect(res.headers()['content-type']).toContain('application/json');
  });

  // ── GET SINGLE ───────────────────────────────────────
  test('TC004 - GET /posts/1 returns status 200', async () => {
    const res = await api.get(`${BASE}/posts/1`);
    expect(res.status()).toBe(200);
  });

  test('TC005 - GET /posts/1 has all required fields', async () => {
    const res = await api.get(`${BASE}/posts/1`);
    const data = await api.getJson(res);
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('userId');
    expect(data).toHaveProperty('title');
    expect(data).toHaveProperty('body');
  });

  test('TC006 - GET /posts/5 returns correct post id', async () => {
    const res = await api.get(`${BASE}/posts/5`);
    const data = await api.getJson(res);
    expect(data.id).toBe(5);
  });

  test('TC007 - GET /posts/9999 returns 404 for missing post', async () => {
    const res = await api.get(`${BASE}/posts/9999`);
    expect(res.status()).toBe(404);
  });

  test('TC008 - GET /posts?userId=1 filters correctly', async () => {
    const res = await api.get(`${BASE}/posts`, { userId: 1 });
    const data = await api.getJson(res);
    expect(data.length).toBeGreaterThan(0);
    data.forEach(post => expect(post.userId).toBe(1));
  });

  test('TC009 - GET /posts returns non-empty title for each post', async () => {
    const res = await api.get(`${BASE}/posts`);
    const data = await api.getJson(res);
    data.forEach(post => expect(post.title.length).toBeGreaterThan(0));
  });

  // ── POST ─────────────────────────────────────────────
  test('TC010 - POST /posts returns status 201', async () => {
    const res = await api.post(`${BASE}/posts`, {
      title: 'Test Title',
      body: 'Test body content',
      userId: 1
    });
    expect(res.status()).toBe(201);
  });

  test('TC011 - POST /posts returns created post with an ID', async () => {
    const payload = { title: 'Automation Post', body: 'Created by Playwright', userId: 2 };
    const res = await api.post(`${BASE}/posts`, payload);
    const data = await api.getJson(res);
    expect(data.id).toBeDefined();
    expect(data.title).toBe(payload.title);
    expect(data.userId).toBe(payload.userId);
  });

  test('TC012 - POST /posts echoes back the sent body', async () => {
    const payload = { title: 'Echo Test', body: 'echo body', userId: 3 };
    const res = await api.post(`${BASE}/posts`, payload);
    const data = await api.getJson(res);
    expect(data.body).toBe(payload.body);
  });

  // ── PUT ──────────────────────────────────────────────
  test('TC013 - PUT /posts/1 returns status 200', async () => {
    const res = await api.put(`${BASE}/posts/1`, {
      id: 1, title: 'Updated', body: 'Updated body', userId: 1
    });
    expect(res.status()).toBe(200);
  });

  test('TC014 - PUT /posts/1 returns updated title in response', async () => {
    const res = await api.put(`${BASE}/posts/1`, {
      id: 1, title: 'My New Title', body: 'body', userId: 1
    });
    const data = await api.getJson(res);
    expect(data.title).toBe('My New Title');
  });

  // ── DELETE ───────────────────────────────────────────
  test('TC015 - DELETE /posts/1 returns status 200', async () => {
    const res = await api.delete(`${BASE}/posts/1`);
    expect(res.status()).toBe(200);
  });

  test('TC016 - DELETE /posts/1 returns empty object', async () => {
    const res = await api.delete(`${BASE}/posts/1`);
    const data = await api.getJson(res);
    expect(data).toEqual({});
  });

});
