import { Pool } from "pg";

// instaciar objeto
export const pool = new Pool({
  user: "postgres",
  host: "127.0.0.1",
  database: "api_node_pg",
  password: "123456",
  port: 5432 // Puerto por defecto de PostgreSQL
});
// 127.0.0.1:27017/api_node_pg

 // query ya nos conecta y desconecta automaticamente

const dbConnect = async () => {
  try {
    const res = await pool.query("SELECT NOW()"); // retorna la fecha
    console.log("Base de datos PostgreSQL local conectada:", res.rows[0].now);
  } catch (error) {
    console.error("Error al conectar a PostgreSQL:", error);
  }
}

dbConnect();

