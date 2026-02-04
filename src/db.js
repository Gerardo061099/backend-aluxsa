// db.js
import { createPool } from "mysql2/promise";

export const pool = createPool({
  host: "up-de-fra1-mysql-1.db.run-on-seenode.com",
  user: "db_no3unv8t6ye6",
  password: "aS9en2PcJciT4aaRf76FcUf3",
  port: 11550,
  database: "db_no3unv8t6ye6",
});

export default pool;
