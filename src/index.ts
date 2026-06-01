import { Elysia, t } from "elysia";
import { db } from "./db/db";
import { users } from "./db/schema";
import { usersRoutes } from "./routes/users-routes";

const app = new Elysia()
  .use(usersRoutes)
  .get("/", () => ({ message: "Hello Elysia" }))
  .get("/users", async () => {
    try {
      const allUsers = await db.select().from(users);
      return allUsers;
    } catch (error: any) {
      return { success: false, error: error?.message || "Unknown error" };
    }
  })
  .post(
    "/users",
    async ({ body }) => {
      try {
        const { name, email } = body;
        await db.insert(users).values({ name, email });
        return { success: true, message: "User created successfully" };
      } catch (error: any) {
        return { success: false, error: error?.message || "Unknown error" };
      }
    },
    {
      body: t.Object({
        name: t.String(),
        email: t.String(),
      }),
    }
  )
  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
