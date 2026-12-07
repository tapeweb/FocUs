import { integer, pgTable, varchar } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const sessionTokenTable = pgTable("sessionToken", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer()
    .notNull()
    .references(() => usersTable.id, {
      onDelete: "cascade",
    })
    .unique(),
  token: varchar({ length: 255 }).notNull().unique(),
});
