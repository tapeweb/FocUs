import { database, type DatabaseClient } from "@/config/database";
import { ActiveTaskModel } from "./model";
import { sessionTokenTable } from "@/database/schema/userRelation/sessionToken";
import { and, count, eq } from "drizzle-orm";
import { status } from "elysia";
import { usersTable } from "@/database/schema/userRelation/users";
import { activeTaskTable } from "@/database/schema/tasks/activeTask";
import { archiveTaskTable } from "@/database/schema/tasks/archiveTask";

export abstract class ActiveTaskService {
  static async create(
    token: string,
    { title, description }: ActiveTaskModel["create"],
    client: DatabaseClient = database,
  ) {
    const [existingToken] = await client
      .select()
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

      const [countTasks] = await transaction
        .select({ Count: count() })
        .from(activeTaskTable)
        .where(eq(activeTaskTable.userId, existingUser.id));

      if (!countTasks) return true;

      if (countTasks.Count >= 3) return transaction.rollback();

      await transaction.insert(activeTaskTable).values({
        userId: existingUser.id,
        title,
        description,
      });
    });
  }

  static async selectById(
    token: string,
    { id }: ActiveTaskModel["selectById"],
    client: DatabaseClient = database,
  ) {
    const [existingToken] = await client
      .select()
      .from(sessionTokenTable)
      .where(eq(sessionTokenTable.token, token));

    if (!existingToken) return status(401, "Unauthorized");

    const [existingUser] = await client
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, existingToken.userId));

    if (!existingUser) return status(404, "Not Found");

    const [existingTask] = await client
      .select()
      .from(activeTaskTable)
      .where(
        and(
          eq(activeTaskTable.userId, existingUser.id),
          eq(activeTaskTable.id, id),
        ),
      );

    if (!existingTask) return status(404, "Not Found");

    return existingTask;
  }

  static async selectByUserId(
    token: string,
    { userId }: ActiveTaskModel["selectByUserId"],
    client: DatabaseClient = database,
  ) {
    const [existingToken] = await client
      .select()
      .from(sessionTokenTable)
      .where(eq(sessionTokenTable.token, token));

    if (!existingToken) return status(401, "Unauthorized");

    const [existingUser] = await client
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, existingToken.userId));

    if (!existingUser) return status(404, "Not Found");

    const [existingTasks] = await client
      .select()
      .from(activeTaskTable)
      .where(
        and(
          eq(activeTaskTable.userId, existingUser.id),
          eq(activeTaskTable.userId, userId),
        ),
      );

    if (!existingTasks) return status(404, "Not Found");

    return existingTasks;
  }

  static async sendToArchive(
    token: string,
    { id }: ActiveTaskModel["sendToArchive"],
    client: DatabaseClient = database,
  ) {
    const [existingToken] = await client
      .select()
      .from(sessionTokenTable)
      .where(eq(sessionTokenTable.token, token));

    if (!existingToken) return status(401, "Unauthorized");

    const [existingUser] = await client
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, existingToken.userId));

    if (!existingUser) return status(404, "Not Found");

    await client.transaction(async (transaction) => {
      const [existingTask] = await transaction
        .select()
        .from(activeTaskTable)
        .where(
          and(
            eq(activeTaskTable.userId, existingUser.id),
            eq(activeTaskTable.id, id),
          ),
        )
        .for("update");

      if (!existingTask) return transaction.rollback();

      await transaction.insert(archiveTaskTable).values({
        userId: existingTask.userId,
        title: existingTask.title,
        description: existingTask.description,
        createdAt: existingTask.createdAt,
      });

      await transaction
        .delete(activeTaskTable)
        .where(
          and(
            eq(activeTaskTable.userId, existingUser.id),
            eq(activeTaskTable.id, id),
          ),
        );
    });
  }
}
