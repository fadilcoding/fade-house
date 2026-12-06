import { Pool } from "pg";

const pool = new Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "fadil22",
  database: "fade_house",
});

export default pool;