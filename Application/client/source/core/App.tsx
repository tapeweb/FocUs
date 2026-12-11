import { RouterProvider } from "react-router-dom";
import { AppRouter } from "./Router";
import { usePageVisibility } from "@/shared/hooks/usePageVisibility";
import { useEffect } from "react";

export const App = () => {
  const isPageVisible = usePageVisibility();

  useEffect(() => {
    document.title = isPageVisible
      ? "FocUs | Task manager."
      : "FocUs | Page not opened.";
  }, [isPageVisible]);
  return <RouterProvider router={AppRouter} />;
};
