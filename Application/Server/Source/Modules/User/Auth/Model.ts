import { t, type UnwrapSchema } from "elysia";

export const AuthModel = {
  signUpBody: t.Object({
    username: t.String({ minLength: 6, maxLength: 64 }),
    email: t.String({ minLength: 3, maxLength: 255 }),
    password: t.String({ minLength: 8, maxLength: 64 }),
  }),

  signInBody: t.Object({
    username: t.String(),
    password: t.String(),
  }),

  signResponse: t.Object({
    token: t.String(),
  }),
};

export type AuthModel = {
  [key in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[key]>;
};
