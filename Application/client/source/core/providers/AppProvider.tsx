import { useState, type ReactNode } from "react";
import { RootStore } from "@/core/stores/RootStore";
import { AppStoreContext } from "./AppStoreContext";
import { lightTheme } from "@/shared/theme/theme";
import { ThemeProvider, CssBaseline } from "@mui/material";

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => {
  const [rootStore] = useState(() => new RootStore());

  return (
    <AppStoreContext.Provider value={rootStore}>
      <ThemeProvider theme={lightTheme}>
        <CssBaseline>{children}</CssBaseline>
      </ThemeProvider>
    </AppStoreContext.Provider>
  );
};
