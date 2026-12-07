import { status } from "elysia";

export const extractToken = (authorization: string) => {
  if (!authorization.startsWith("Bearer ")) throw status(401, "Unauthorized");

  return authorization.slice(7);
};
