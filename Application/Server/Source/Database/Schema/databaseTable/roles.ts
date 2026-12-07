import { integer, pgEnum, pgTable, varchar } from "drizzle-orm/pg-core";

export const rolesEnum = pgEnum("rolesEnum", ["user", "admin"]);

export const rolesTable = pgTable("roles", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  roleName: rolesEnum().notNull().unique(),
});
