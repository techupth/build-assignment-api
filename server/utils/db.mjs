// Create PostgreSQL Connection Pool here !
import * as pg from "pg";
const { Pool } = pg.default;

const connectionPool = new Pool({
  connectionString:
    "postgresql://postgres:Post028688992@localhost:5432/mattayom-test-school",
});

export default connectionPool;
