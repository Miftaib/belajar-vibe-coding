import { Elysia, t } from "elysia";
import { registerUser } from "../services/users-services";

export const usersRoutes = new Elysia().post(
  "/api/users",
  async ({ body, set }) => {
    try {
      // Panggil fungsi service register dengan meneruskan data dari request body
      await registerUser(body);
      
      // Jika proses service berjalan lancar tanpa error, kembalikan response JSON {"data": "OK"}
      return { data: "OK" };
    } catch (error: any) {
      // Jika service menghasilkan error "Email sudah terdaftar", tangkap error tersebut 
      // dan kembalikan format response JSON sesuai spesifikasi beserta status code 400 Bad Request
      if (error.message === "Email sudah terdaftar") {
        set.status = 400;
        return { error: "Email sudah terdaftar" };
      }
      
      set.status = 500;
      return { error: error.message || "Internal Server Error" };
    }
  },
  {
    // Validasi schema request body menggunakan fitur schema validator bawaan Elysia (t.Object)
    body: t.Object({
      name: t.String({ minLength: 1 }),
      email: t.String({ minLength: 1 }),
      password: t.String({ minLength: 1 }),
    }),
  }
);
