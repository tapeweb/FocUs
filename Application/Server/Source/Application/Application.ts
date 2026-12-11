import { activeTask } from "@/modules/task/active";
import { archiveTask } from "@/modules/task/archive";
import { deleteTask } from "@/modules/task/delete";
import { auth } from "@/modules/user/auth";
import { userRelation } from "@/modules/user/userRelation";
import { corsMiddleware } from "@/middlewares/cors";
import Elysia from "elysia";

export const application = new Elysia()
  .use(corsMiddleware)
  .use(auth)
  .use(userRelation)
  .use(activeTask)
  .use(archiveTask)
  .use(deleteTask);

export type app = typeof application;
