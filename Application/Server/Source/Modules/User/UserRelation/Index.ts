import Elysia, { status } from "elysia";
import { updateBody, updateQuery, UserRelationModel } from "./model";
import { extractToken } from "@/utils/extractToken";
import { UserRelationService } from "./service";

export const UserRelation = new Elysia({ prefix: "/userRelation" })
  .get(
    "/select",
    async ({ headers, status }) => {
      const token = extractToken(headers.authorization);
      const response = await UserRelationService.select(token);

      if (!response) return status(403, "Forbidden");
      return response;
    },
    {
      headers: UserRelationModel["bearerAuth"],
      status: UserRelationModel["userResponse"],
    },
  )
  .get(
    "/selectById",
    async ({ headers, query, status }) => {
      const token = extractToken(headers.authorization);
      const response = await UserRelationService.selectById(token, {
        id: query.id,
      });

      if (!response) return status(403, "Forbidden");

      return response;
    },
    {
      headers: UserRelationModel["bearerAuth"],
      query: UserRelationModel["selectById"],
      status: UserRelationModel["userResponse"],
    },
  )
  .get(
    "/selectByUsername",
    async ({ headers, query, status }) => {
      const token = extractToken(headers.authorization);
      const response = await UserRelationService.selectByUsername(token, {
        username: query.username,
      });

      if (!response) return status(403, "Forbidden");

      return response;
    },
    {
      headers: UserRelationModel["bearerAuth"],
      query: UserRelationModel["selectByUsername"],
      status: UserRelationModel["userResponse"],
    },
  )
  .patch(
    "/update",
    async ({ headers, query, body }) => {
      const token = extractToken(headers.authorization);
      await UserRelationService.update(token, {
        query: {
          id: query.id,
        },
        body: {
          data: {
            username: body.data.username,
            email: body.data.email,
          },
        },
      });
    },
    {
      headers: UserRelationModel["bearerAuth"],
      query: updateQuery,
      body: updateBody,
    },
  )
  .delete(
    "/delete",
    async ({ headers, query }) => {
      const token = extractToken(headers.authorization);
      await UserRelationService.delete(token, {
        id: query.id,
      });
    },
    {
      headers: UserRelationModel["bearerAuth"],
      query: UserRelationModel["delete"],
    },
  );
