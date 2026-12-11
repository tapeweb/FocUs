import { WelcomeRoutes } from "@/features/Welcome/routes";
import { createBrowserRouter } from "react-router-dom";
import { AuthRoutes } from "@/features/Auth/routes";
import { ProfileRoutes } from "@/features/User/routes";
import { FullLayout } from "./layouts/FullLayout";

export const AppRouter = createBrowserRouter([
  {
    element: <FullLayout />,
    children: [...WelcomeRoutes, ...AuthRoutes, ...ProfileRoutes],
  },
]);
