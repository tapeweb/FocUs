import { NotFoundRoutes } from "../../features/NotFound/Routes";
import { HomeRoutes } from "../../features/Home/Routes";
import { createBrowserRouter } from "react-router-dom";
import { AuthRoutes } from "../../features/Auth/Routes";
import { RegisterRoutes } from "../../features/Register/Routes";

export const AppRouter = createBrowserRouter([
  ...HomeRoutes,
  ...NotFoundRoutes,
  ...AuthRoutes,
  ...RegisterRoutes,
]);
