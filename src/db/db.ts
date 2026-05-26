import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

// Create a pool connection using standard or environment URL
const poolConnection = mysql.createPool(
  process.env.DATABASE_URL || "mysql://root:password@127.0.0.1:3306/belajar_vibe"
);

export const db = drizzle(poolConnection);
