import { createContext, useContext } from "react";
import { taskStore } from "./TaskStore";
import { quoteStore } from "./QuoteStore";
import { themeStore } from "./ThemeStore";
import { uiStore } from "./UIStore";

class RootStore {
  taskStore = taskStore;
  quoteStore = quoteStore;
  themeStore = themeStore;
  uiStore = uiStore;
}

export const rootStore = new RootStore();
const StoreContext = createContext(rootStore);

export const useStore = () => useContext(StoreContext);
export const StoreProvider = StoreContext.Provider;
