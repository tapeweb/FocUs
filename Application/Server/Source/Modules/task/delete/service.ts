import { database, type DatabaseClient } from "../../../config/database";
import { DeleteTaskModel } from "./model";
import { sessionTokenTable } from "../../../database/schema/userRelation/sessionToken";
import { and, eq } from "drizzle-orm";
import { status } from "elysia";
import { usersTable } from "../../../database/schema/userRelation/users";
import { deleteTaskTable } from "../../../database/schema/tasks/deleteTask";

export abstract class DeleteTaskService {
  static async selectById(
    token: string,
    { id }: DeleteTaskModel["selectById"],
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

    const [existingDeletedTask] = await client
      .select()
      .from(deleteTaskTable)
      .where(
        and(
          eq(deleteTaskTable.id, id),
          eq(deleteTaskTable.userId, existingUser.id),
        ),
      );

    if (!existingDeletedTask) return status(404, "Not Found");

    return existingDeletedTask;
  }
}
