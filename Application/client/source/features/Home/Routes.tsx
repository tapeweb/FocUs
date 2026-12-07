import { FullLayout } from "../../layouts/FullLayout";
import type { RouteObject } from "react-router-dom";
import { HomeView } from "./Views/HomeView";

export const HomeRoutes: RouteObject[] = [
  {
    path: "/",
    Component: FullLayout,
    children: [{ index: true, Component: HomeView }],
  },
];
