import { createContext } from "react";
import { RootStore } from "@/core/stores/RootStore";

export const AppStoreContext = createContext<RootStore | null>(null);
