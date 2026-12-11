import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({ length: 64 }).notNull().unique(),
  email: varchar({ length: 255 }).notNull().unique(),
  hashedPassword: varchar({ length: 255 }).notNull(),
  firstName: varchar({ length: 128 }),
  lastName: varchar({ length: 128 }),
  createdAt: timestamp("createdAt", { mode: "string" }).defaultNow(),
});
