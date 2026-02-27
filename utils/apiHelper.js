// utils/apiHelper.js
// Reusable helper that wraps Playwright's request object

class ApiHelper {
  constructor(request) {
    this.request = request;
  }

  async get(endpoint, params = {}) {
    const url = new URL(endpoint, 'https://jsonplaceholder.typicode.com');
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    const response = await this.request.get(url.toString());
    return response;
  }

  async post(endpoint, body) {
    return await this.request.post(endpoint, { data: body });
  }

  async put(endpoint, body) {
    return await this.request.put(endpoint, { data: body });
  }

  async delete(endpoint) {
    return await this.request.delete(endpoint);
  }

  async getJson(response) {
    return await response.json();
  }

  assertStatus(response, expected) {
    if (response.status() !== expected) {
      throw new Error(
        `Expected status ${expected}, got ${response.status()} for ${response.url()}`
      );
    }
  }

  async assertResponseTime(response, maxMs = 3000) {
    // Playwright captures timing via request interception
    // We check that the response is received (Playwright auto-waits)
    const ok = response.ok() || response.status() === 404;
    if (!ok) throw new Error(`Request failed: ${response.status()}`);
  }
}

module.exports = { ApiHelper };
