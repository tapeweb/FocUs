import { t, type UnwrapSchema } from "elysia";

export const createBody = t.Object({
  title: t.String(),
  description: t.String(),
});

const taskResponseSchema = t.Object({
  id: t.Number(),
  userId: t.Number(),
  title: t.String(),
  description: t.String(),
  createdAt: t.String(),
});

const bearerAuth = t.Object({
  authorization: t.String(),
});

export const ActiveTaskModel = {
  create: createBody,

  selectById: t.Object({
    id: t.Number(),
  }),

  selectByUserId: t.Object({
    userId: t.Number(),
  }),

  sendToArchive: t.Object({
    id: t.Number(),
  }),

  taskResponse: taskResponseSchema,
  tasksResponse: t.Array(taskResponseSchema),

  bearerAuth,
};

export type ActiveTaskModel = {
  [key in keyof typeof ActiveTaskModel]: UnwrapSchema<
    (typeof ActiveTaskModel)[key]
  >;
};
