import type { RouteObject } from "react-router-dom";
import { NotFoundView } from "./Views/NotFoundView";

export const NotFoundRoutes: RouteObject[] = [
  {
    path: "*",
    Component: NotFoundView,
  },
];
