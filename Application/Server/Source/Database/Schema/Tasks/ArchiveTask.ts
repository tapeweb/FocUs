import {
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { usersTable } from "@/database/schema/userRelation/users";

export const archiveTaskTable = pgTable("archiveTask", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  userId: integer()
    .notNull()
    .references(() => usersTable.id, {
      onDelete: "cascade",
    }),

  title: varchar({ length: 64 }).notNull(),
  description: text().notNull(),

  createdAt: timestamp("createdAt", {
    mode: "string",
  }).notNull(),

  archivedAt: timestamp("archivedAt", {
    mode: "string",
  })
    .notNull()
    .defaultNow(),
});
