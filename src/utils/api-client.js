const { request } = require('@playwright/test');

class ApiClient {
  constructor(env) {
    this.context = null;
    this.baseURL = env.apiBaseURL;
    this.defaultHeaders = env.apiHeaders;
  }

  async init() {
    this.context = await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: this.defaultHeaders,
    });
  }

  ensureContext() {
    if (!this.context) {
      throw new Error('API client has not been initialised. Call init() first.');
    }
    return this.context;
  }

  async get(url, options) {
    return this.ensureContext().get(url, options);
  }

  async post(url, options) {
    return this.ensureContext().post(url, options);
  }

  async put(url, options) {
    return this.ensureContext().put(url, options);
  }

  async patch(url, options) {
    return this.ensureContext().patch(url, options);
  }

  async delete(url, options) {
    return this.ensureContext().delete(url, options);
  }

  async dispose() {
    if (this.context) {
      await this.context.dispose();
      this.context = null;
    }
  }
}

module.exports = { ApiClient };

