import Elysia from "elysia";
import { AuthModel } from "./model";
import { Auth } from "./service";

export const auth = new Elysia({ prefix: "/auth" })
  .post(
    "/signUp",
    async ({ body, status }) => {
      const response = await Auth.signUp(body);

      if (!response) return status(403, "Forbidden");
      return response;
    },
    {
      body: AuthModel["signUpBody"],
    },
  )
  .post(
    "/signIn",
    async ({ body, status }) => {
      const response = await Auth.signIn(body);

      if (!response) return status(403, "Forbidden");
      return response;
    },
    {
      body: AuthModel["signInBody"],
    },
  );
