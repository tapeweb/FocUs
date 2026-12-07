import {
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { usersTable } from "@/database/schema/userRelation/users";

export const deleteTaskTable = pgTable("deletedTask", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  userId: integer()
    .notNull()
    .references(() => usersTable.id, {
      onDelete: "cascade",
    }),

  title: varchar({ length: 64 }).notNull(),
  description: text().notNull(),

  archivedAt: timestamp("archivedAt", {
    mode: "string",
  }).notNull(),

  deletedAt: timestamp("deletedAt", {
    mode: "string",
  })
    .notNull()
    .defaultNow(),
});
