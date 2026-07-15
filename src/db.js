// db.js
import { createPool } from "mysql2/promise";

export const pool = createPool({
  host: "localhost",
  user: "stacks",
  password: "stacks147852369",
  port: 3306,
  database: "backup_aluxsa",
});

export default pool;
