import { type RouteObject } from "react-router-dom";
import { WelcomeView } from "./views/WelcomeView";

export const WelcomeRoutes: RouteObject[] = [
  {
    path: "/",
    Component: WelcomeView,
  },
];
