import { t, type UnwrapSchema } from "elysia";

export const userResponseBody = t.Object({
  username: t.String(),
  email: t.String(),
  createdAt: t.String(),
});

export const updateQuery = t.Object({
  id: t.Number(),
});

export const updateBody = t.Object({
  data: t.Partial(
    t.Object({
      username: t.String(),
      email: t.String(),
    }),
  ),
});

export const updateSchema = t.Object({
  query: updateQuery,
  body: updateBody,
});

export const bearerAuth = t.Object({
  authorization: t.String(),
});

export const UserRelationModel = {
  selectById: t.Object({
    id: t.Number(),
  }),

  selectByUsername: t.Object({
    username: t.String(),
  }),

  selectByEmail: t.Object({
    email: t.String(),
  }),

  update: updateSchema,

  delete: t.Object({
    id: t.Number(),
  }),

  userResponse: userResponseBody,

  bearerAuth,
};

export type UserRelationModel = {
  [key in keyof typeof UserRelationModel]: UnwrapSchema<
    (typeof UserRelationModel)[key]
  >;
};
