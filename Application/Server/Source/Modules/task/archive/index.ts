import { extractToken } from "@/utils/extractToken";
import Elysia from "elysia";
import { ArchiveTaskModel } from "./model";
import { ArchiveTaskService } from "./service";

export const archiveTask = new Elysia({ prefix: "/archiveTask" })
  .get(
    "/selectById",
    async ({ headers, query, status }) => {
      const token = extractToken(headers.authorization);
      const response = await ArchiveTaskService.selectById(token, {
        id: query.id,
      });

      if (!response) return status(403, "Forbidden");

      return response;
    },
    {
      headers: ArchiveTaskModel["bearerAuth"],
      query: ArchiveTaskModel["selectById"],
      status: ArchiveTaskModel["taskResponse"],
    },
  )
  .get(
    "/selectByUserId",
    async ({ headers, query, status }) => {
      const token = extractToken(headers.authorization);
      const response = await ArchiveTaskService.selectByUserId(token, {
        userId: query.userId,
      });

      if (!response) return status(403, "Forbidden");

      return response;
    },
    {
      headers: ArchiveTaskModel["bearerAuth"],
      query: ArchiveTaskModel["selectByUserId"],
      status: ArchiveTaskModel["tasksResponse"],
    },
  )
  .post(
    "/Restore",
    async ({ headers, query }) => {
      const token = extractToken(headers.authorization);
      await ArchiveTaskService.restore(token, {
        id: query.id,
      });
    },
    {
      headers: ArchiveTaskModel["bearerAuth"],
      query: ArchiveTaskModel["restore"],
    },
  )
  .delete(
    "/delete",
    async ({ headers, query }) => {
      const token = extractToken(headers.authorization);
      await ArchiveTaskService.delete(token, {
        id: query.id,
      });
    },
    {
      headers: ArchiveTaskModel["bearerAuth"],
      query: ArchiveTaskModel["delete"],
    },
  );
