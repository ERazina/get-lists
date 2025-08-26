import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { StoreProvider } from "./stores/RootStore";
import { rootStore } from "./stores/RootStore.js";
import { App } from "./App.jsx";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StoreProvider value={rootStore}>
      <App />
    </StoreProvider>
  </StrictMode>
);
