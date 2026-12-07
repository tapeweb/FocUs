import Elysia, { t } from "elysia";
import { DeleteTaskModel } from "./model";
import { DeleteTaskService } from "./service";
import { extractToken } from "@/utils/extractToken";

export const deleteTask = new Elysia({ prefix: "/deleteTask" }).get(
  "/selectById",
  async ({ headers, query }) => {
    const token = extractToken(headers.authorization);
    return await DeleteTaskService.selectById(token, {
      id: query.id,
    });
  },
  {
    headers: DeleteTaskModel["bearerAuth"],
    query: DeleteTaskModel["selectById"],
    response: {
      200: DeleteTaskModel["taskResponse"],
      404: t.String(),
      401: t.String(),
    },
  },
);
