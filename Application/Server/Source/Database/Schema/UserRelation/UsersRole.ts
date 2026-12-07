import { integer, pgTable } from "drizzle-orm/pg-core";
import { usersTable } from "./users";
import { rolesTable } from "@/database/schema/databaseTable/roles";

export const usersRoleTable = pgTable("usersRole", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer()
    .notNull()
    .references(() => usersTable.id, {
      onDelete: "cascade",
    })
    .unique(),
  roleId: integer()
    .notNull()
    .references(() => rolesTable.id),
});
