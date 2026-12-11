import { useContext } from "react";
import { AppStoreContext } from "@/core/providers/AppStoreContext";

export const useAppStore = () => {
  const context = useContext(AppStoreContext);

  if (!context) {
    throw new Error("useAppStore must be used within AppProvider");
  }

  return context;
};
