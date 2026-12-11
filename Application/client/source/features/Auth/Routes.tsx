import type { RouteObject } from "react-router-dom";
import { AuthView } from "./views/AuthView";
import { RegisterView } from "./views/RegisterView";

export const AuthRoutes: RouteObject[] = [
  {
    path: "/auth",
    Component: AuthView,
  },
  {
    path: "/register",
    Component: RegisterView,
  },
];
