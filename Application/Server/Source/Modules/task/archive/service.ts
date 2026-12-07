import { sessionTokenTable } from "@/database/schema/userRelation/sessionToken";
import { ArchiveTaskModel } from "./model";
import { and, count, eq, getTableColumns } from "drizzle-orm";
import { status } from "elysia";
import { usersTable } from "@/database/schema/userRelation/users";
import { archiveTaskTable } from "@/database/schema/tasks/archiveTask";
import { type DatabaseClient, database } from "@/config/database";
import { activeTaskTable } from "@/database/schema/tasks/activeTask";
import { deleteTaskTable } from "@/database/schema/tasks/deleteTask";

export abstract class ArchiveTaskService {
  static async selectById(
    token: string,
    { id }: ArchiveTaskModel["selectById"],
    client: DatabaseClient = database,
  ) {
    const [existingToken] = await client
      .select({
        userId: sessionTokenTable.userId,
      })
      .from(sessionTokenTable)
      .where(eq(sessionTokenTable.token, token));

    if (!existingToken) return status(404, "Not Found");

    const [existingUser] = await client
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, existingToken.userId));

    if (!existingUser) return status(404, "Not Found");

    const [existingTask] = await client
      .select()
      .from(archiveTaskTable)
      .where(
        and(
          eq(archiveTaskTable.id, id),
          eq(archiveTaskTable.userId, existingUser.id),
        ),
      );

    if (!existingTask) return status(404, "Not Found");

    return status(200, existingTask);
  }

  static async selectByUserId(
    token: string,
    { userId }: ArchiveTaskModel["selectByUserId"],
    client: DatabaseClient = database,
  ) {
    const [existingToken] = await client
      .select({
        userId: sessionTokenTable.userId,
      })
      .from(sessionTokenTable)
      .where(eq(sessionTokenTable.token, token));

    if (!existingToken) return status(404, "Not Found");

    const [existingUser] = await client
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, existingToken.userId));

    if (!existingUser) return status(404, "Not Found");

    const existingTasks = await client
      .select()
      .from(archiveTaskTable)
      .where(
        and(
          eq(archiveTaskTable.userId, userId),
          eq(archiveTaskTable.userId, existingUser.id),
        ),
      );

    return status(200, existingTasks);
  }

  static async restore(
    token: string,
    { id }: ArchiveTaskModel["restore"],
    client: DatabaseClient = database,
  ) {
    const [existingToken] = await client
      .select({
        userId: sessionTokenTable.userId,
      })
      .from(sessionTokenTable)
      .where(eq(sessionTokenTable.token, token));

    if (!existingToken) return status(401, "Unauthorized");

    await client.transaction(async (transaction) => {
      const [existingUser] = await transaction
        .select()
        .from(usersTable)
        .where(eq(usersTable.id, existingToken.userId))
        .for("update");

      if (!existingUser) return transaction.rollback();

      const [existingTask] = await transaction
        .select()
        .from(archiveTaskTable)
        .where(
          and(
            eq(archiveTaskTable.id, id),
            eq(archiveTaskTable.userId, existingUser.id),
          ),
        )
        .for("update");

      if (!existingTask) return transaction.rollback();

      const [countTasks] = await transaction
        .select({
          count: count(),
        })
        .from(activeTaskTable)
        .where(eq(activeTaskTable.userId, existingUser.id));
      if (!countTasks) return transaction.rollback();

      if (countTasks.count >= 3) return transaction.rollback();

      await transaction
        .insert(activeTaskTable)
        .values({
          userId: existingTask.userId,
          title: existingTask.title,
          description: existingTask.description,
          createdAt: existingTask.createdAt,
        })
        .returning();

      await transaction
        .delete(archiveTaskTable)
        .where(eq(archiveTaskTable.id, id));
    });
  }

  static async delete(
    token: string,
    { id }: ArchiveTaskModel["delete"],
    client: DatabaseClient = database,
  ) {
    await client.transaction(async (transaction) => {
      const [existingToken] = await transaction
        .select({
          userId: sessionTokenTable.userId,
        })
        .from(sessionTokenTable)
        .where(eq(sessionTokenTable.token, token));

      if (!existingToken) return;

      const [existingUser] = await transaction
        .select()
        .from(usersTable)
        .where(eq(usersTable.id, existingToken.userId))
        .for("update");

      if (!existingUser) return;

      const [existingTask] = await transaction
        .select()
        .from(archiveTaskTable)
        .where(
          and(
            eq(archiveTaskTable.id, id),
            eq(archiveTaskTable.userId, existingUser.id),
          ),
        )
        .for("update");

      if (!existingTask) return;

      await transaction
        .insert(deleteTaskTable)
        .values({
          userId: existingTask.userId,
          title: existingTask.title,
          description: existingTask.description,
          archivedAt: existingTask.archivedAt,
        })
        .returning();

      await transaction
        .delete(archiveTaskTable)
        .where(
          and(
            eq(archiveTaskTable.id, id),
            eq(archiveTaskTable.userId, existingUser.id),
          ),
        );
    });
  }
}
