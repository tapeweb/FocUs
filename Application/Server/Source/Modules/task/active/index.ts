import Elysia from "elysia";
import { ActiveTaskModel } from "./model";
import { ActiveTaskService } from "./service";
import { extractToken } from "@/utils/extractToken";

export const activeTask = new Elysia({ prefix: "/activeTask" })
  .post(
    "/create",
    async ({ headers, body }) => {
      const token = extractToken(headers.authorization);
      await ActiveTaskService.create(token, {
        title: body.title,
        description: body.description,
      });
    },
    {
      headers: ActiveTaskModel["bearerAuth"],
      body: ActiveTaskModel["create"],
    },
  )
  .get(
    "/selectById",
    async ({ headers, query, status }) => {
      const token = extractToken(headers.authorization);
      const response = await ActiveTaskService.selectById(token, {
        id: query.id,
      });

      if (!response) return status(403, "Forbidden");
      return response;
    },
    {
      headers: ActiveTaskModel["bearerAuth"],
      query: ActiveTaskModel["selectById"],
    },
  )
  .get(
    "/selectByUserId",
    async ({ headers, query, status }) => {
      const token = extractToken(headers.authorization);
      const response = await ActiveTaskService.selectByUserId(token, {
        userId: query.userId,
      });

      if (!response) return status(403, "Forbidden");
      return response;
    },
    {
      headers: ActiveTaskModel["bearerAuth"],
      query: ActiveTaskModel["selectByUserId"],
    },
  )
  .post(
    "/sendToArchive",
    async ({ headers, query }) => {
      const token = extractToken(headers.authorization);
      await ActiveTaskService.sendToArchive(token, {
        id: query.id,
      });
    },
    {
      headers: ActiveTaskModel["bearerAuth"],
      query: ActiveTaskModel["sendToArchive"],
    },
  );
