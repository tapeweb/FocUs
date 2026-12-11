import { type RouteObject } from "react-router-dom";
import { ProfileView } from "./views/ProfileView";

export const ProfileRoutes: RouteObject[] = [
  {
    path: "/profile",
    Component: ProfileView,
  },
];
