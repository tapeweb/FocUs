import { t, type UnwrapSchema } from "elysia";

const bearerAuth = t.Object({
  authorization: t.String(),
});

const taskResponseSchema = t.Object({
  id: t.Number(),
  userId: t.Number(),
  title: t.String(),
  description: t.String(),
  createdAt: t.String(),
  archivedAt: t.String(),
});

export const ArchiveTaskModel = {
  selectById: t.Object({
    id: t.Number(),
  }),

  selectByUserId: t.Object({
    userId: t.Number(),
  }),

  restore: t.Object({
    id: t.Number(),
  }),

  delete: t.Object({
    id: t.Number(),
  }),

  taskResponse: taskResponseSchema,
  tasksResponse: t.Array(taskResponseSchema),

  bearerAuth,
};

export type ArchiveTaskModel = {
  [key in keyof typeof ArchiveTaskModel]: UnwrapSchema<
    (typeof ArchiveTaskModel)[key]
  >;
};
