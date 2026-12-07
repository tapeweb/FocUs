import type { RouteObject } from "react-router-dom";
import { AuthView } from "./Views/AuthView";

export const AuthRoutes: RouteObject[] = [
  {
    path: "/auth",
    Component: AuthView,
  },
];
