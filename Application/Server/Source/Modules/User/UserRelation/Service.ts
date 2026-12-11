import { database, type DatabaseClient } from "@/config/database";
import type { UserRelationModel } from "./model";
import { usersTable } from "@/database/schema/userRelation/users";
import { and, eq } from "drizzle-orm";
import { sessionTokenTable } from "@/database/schema/userRelation/sessionToken";
import { status } from "elysia";

export abstract class UserRelationService {
  static async select(token: string, client: DatabaseClient = database) {
    const [existingToken] = await client
      .select({ userId: sessionTokenTable.userId })
      .from(sessionTokenTable)
      .where(eq(sessionTokenTable.token, token));

    if (!existingToken) return status(401, "Unauthorized");

    const [existingUser] = await client
      .select({
        id: usersTable.id,
        username: usersTable.username,
        email: usersTable.email,
      })
      .from(usersTable)
      .where(eq(usersTable.id, existingToken.userId));

    if (!existingUser) return status(404, "Not Found");

    return existingUser;
  }

  static async selectById(
    token: string,
    { id }: UserRelationModel["selectById"],
    client: DatabaseClient = database,
  ) {
    const [existingToken] = await client
      .select({
        UserId: sessionTokenTable.userId,
      })
      .from(sessionTokenTable)
      .where(eq(sessionTokenTable.token, token));

    if (!existingToken) return status(404, "Not Found");

    const [existingUser] = await client
      .select()
      .from(usersTable)
      .where(
        and(eq(usersTable.id, existingToken.UserId), eq(usersTable.id, id)),
      );

    if (!existingUser) return status(404, "Not Found");

    return existingUser;
  }

  static async selectByUsername(
    token: string,
    { username }: UserRelationModel["selectByUsername"],
    client: DatabaseClient = database,
  ) {
    const [existingToken] = await client
      .select({
        userId: sessionTokenTable.userId,
      })
      .from(sessionTokenTable)
      .where(eq(sessionTokenTable.token, token));

    if (!existingToken) return status(404, "Not Found");

    const [existingUserByUserId] = await client
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, existingToken.userId));

    if (!existingUserByUserId) return status(404, "Not Found");

    const [existingUser] = await client
      .select({
        id: usersTable.id,
        username: usersTable.username,
        email: usersTable.email,
        createdAt: usersTable.createdAt,
      })
      .from(usersTable)
      .where(
        and(
          eq(usersTable.username, username),
          eq(usersTable.id, existingUserByUserId.id),
        ),
      );

    if (!existingUser) return status(404, "Not Found");

    return existingUser;
  }

  static async selectByEmail(
    token: string,
    { email }: UserRelationModel["selectByEmail"],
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
      .select({
        id: usersTable.id,
        username: usersTable.username,
        email: usersTable.email,
        createdAt: usersTable.createdAt,
      })
      .from(usersTable)
      .where(
        and(
          eq(usersTable.email, email),
          eq(usersTable.id, existingToken.userId),
        ),
      );

    if (!existingUser) return status(404, "Not Found");

    return existingUser;
  }

  static async update(
    token: string,
    { query, body }: UserRelationModel["update"],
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
      .where(
        and(
          eq(usersTable.id, query.id),
          eq(usersTable.id, existingToken.userId),
        ),
      );

    if (!existingUser) return status(404, "Not Found");

    await client
      .update(usersTable)
      .set({
        username: body.data.username,
        email: body.data.email,
      })
      .where(eq(usersTable.id, existingUser.id))
      .returning();
  }

  static async delete(
    token: string,
    { id }: UserRelationModel["delete"],
    client: DatabaseClient = database,
  ) {
    await client.transaction(async (transaction) => {
      const [ExistingToken] = await transaction
        .select({
          UserId: sessionTokenTable.userId,
        })
        .from(sessionTokenTable)
        .where(eq(sessionTokenTable.token, token));

      if (!ExistingToken) return transaction.rollback();

      const [ExistingUser] = await transaction
        .select()
        .from(usersTable)
        .where(
          and(eq(usersTable.id, ExistingToken.UserId), eq(usersTable.id, id)),
        );

      if (!ExistingUser) return transaction.rollback();

      await transaction
        .delete(usersTable)
        .where(eq(usersTable.id, ExistingUser.id));
    });
  }
}
