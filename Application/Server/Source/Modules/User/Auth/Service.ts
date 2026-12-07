import { database, type DatabaseClient } from "@/config/database";
import type { AuthModel } from "./model";
import { usersTable } from "@/database/schema/userRelation/users";
import { and, eq, or } from "drizzle-orm";
import { randomUUIDv7 } from "bun";
import { sessionTokenTable } from "@/database/schema/userRelation/sessionToken";
import { rolesTable } from "@/database/schema/databaseTable/roles";
import { usersRoleTable } from "@/database/schema/userRelation/usersRole";
import { status } from "elysia";

export abstract class Auth {
  static async signUp(
    { username, email, password }: AuthModel["signUpBody"],
    client: DatabaseClient = database,
  ) {
    return await client.transaction(async (transaction) => {
      const [existingUser] = await transaction
        .select()
        .from(usersTable)
        .where(
          or(eq(usersTable.username, username), eq(usersTable.email, email)),
        );

      if (existingUser) return transaction.rollback();

      const hashedPassword = await Bun.password.hash(password);

      const [createdUser] = await transaction
        .insert(usersTable)
        .values({ username, email, hashedPassword })
        .returning({ id: usersTable.id });

      if (!createdUser) return transaction.rollback();

      const token = randomUUIDv7();
      await transaction.insert(sessionTokenTable).values({
        userId: createdUser.id,
        token,
      });

      const [resultUserRole] = await transaction
        .select({ id: rolesTable.id })
        .from(rolesTable)
        .where(eq(rolesTable.roleName, "user"));

      if (!resultUserRole) return transaction.rollback();

      await transaction.insert(usersRoleTable).values({
        userId: createdUser.id,
        roleId: resultUserRole.id,
      });
      return status(200, token);
    });
  }

  static async signIn(
    { username, password }: AuthModel["signInBody"],
    client: DatabaseClient = database,
  ) {
    return await client.transaction(async (transaction) => {
      const [existingUser] = await transaction
        .select({
          id: usersTable.id,
          hashedPassword: usersTable.hashedPassword,
        })
        .from(usersTable)
        .where(and(eq(usersTable.username, username)));

      if (!existingUser) return transaction.rollback();

      const matchHashedUserPassword = await Bun.password.verify(
        password,
        existingUser.hashedPassword,
      );

      if (!matchHashedUserPassword) return transaction.rollback();

      const [existingToken] = await transaction
        .select({
          token: sessionTokenTable.token,
        })
        .from(sessionTokenTable)
        .where(eq(sessionTokenTable.userId, existingUser.id));

      if (!existingToken) return transaction.rollback();

      return status(200, existingToken.token);
    });
  }
}
