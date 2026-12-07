import { t, type UnwrapSchema } from "elysia";

export const taskResponseSchema = t.Object({
  id: t.Number(),
  userId: t.Number(),
  title: t.String(),
  description: t.String(),
  archivedAt: t.String(),
  deletedAt: t.String(),
});

export const bearerAuth = t.Object({
  authorization: t.String(),
});

export const DeleteTaskModel = {
  selectById: t.Object({
    id: t.Number(),
  }),

  bearerAuth,

  taskResponse: taskResponseSchema,
};

export type DeleteTaskModel = {
  [key in keyof typeof DeleteTaskModel]: UnwrapSchema<
    (typeof DeleteTaskModel)[key]
  >;
};
