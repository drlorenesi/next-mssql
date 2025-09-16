import sql from "mssql";

const dbConfig: sql.config = {
  user: process.env.DB_USER || "username",
  password: process.env.DB_PASSWORD || "password",
  server: process.env.DB_SERVER || "localhost",
  database: process.env.DB_NAME || "your_database",
  port: parseInt(process.env.DB_PORT || "1433"),
  pool: {
    max: 10, // Maximum number of connections in pool
    min: 0, // Minimum number of connections in pool
    idleTimeoutMillis: 30000, // Connection idle timeout
    acquireTimeoutMillis: 30000, // Timeout when acquiring a connection
  },
  options: {
    encrypt: process.env.DB_ENCRYPT === "true", // For Azure
    trustServerCertificate: process.env.DB_TRUST_CERT === "true", // For self-signed certs
    enableArithAbort: true,
  },
};
