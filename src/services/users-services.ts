import { db } from "../db/db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

export async function registerUser(payload: typeof users.$inferInsert) {
  const { name, email, password } = payload;

  // 1. Logika Pengecekan: Lakukan query untuk mencari apakah user dengan email tersebut sudah ada
  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  // 2. Penanganan Error: Jika email ditemukan, segera throw sebuah error
  if (existingUser.length > 0) {
    throw new Error("Email sudah terdaftar");
  }

  // 3. Hashing Password: Jika email belum ada, hash nilai password menggunakan bcrypt (Bun.password)
  const hashedPassword = await Bun.password.hash(password, {
    algorithm: "bcrypt",
    cost: 10,
  });

  // 4. Penyimpanan: Simpan data name, email, dan password yang sudah di-hash ke tabel users
  await db.insert(users).values({
    name,
    email,
    password: hashedPassword,
  });

  return { success: true };
}
