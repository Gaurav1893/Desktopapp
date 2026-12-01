const sql = require('mssql');

class DatabaseClient {
  constructor(config) {
    this.pool = null;
    this.config = config;
  }

  async connect() {
    if (this.pool) {
      return;
    }

    this.pool = await sql.connect({
      server: this.config.server,
      database: this.config.database,
      user: this.config.user,
      password: this.config.password,
      options: {
        encrypt: (this.config.options && this.config.options.encrypt) || false,
        trustServerCertificate: (this.config.options && this.config.options.trustServerCertificate) || false,
        port: (this.config.options && this.config.options.port) || undefined,
      },
    });
  }

  async query(queryText, params) {
    if (!this.pool) {
      throw new Error('Database connection has not been established. Call connect() first.');
    }

    const request = this.pool.request();
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        request.input(key, value);
      }
    }

    const result = await request.query(queryText);
    return result.recordset || [];
  }

  async close() {
    if (this.pool) {
      await this.pool.close();
      this.pool = null;
    }
  }
}

module.exports = { DatabaseClient };

