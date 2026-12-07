import type { RouteObject } from "react-router-dom";
import { RegisterView } from "./Views/RegisterView";

export const RegisterRoutes: RouteObject[] = [
  {
    path: "/register",
    Component: RegisterView,
  },
];
