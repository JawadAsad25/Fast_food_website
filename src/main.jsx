import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// import {BroweserRouter} from "react-Router-dom"
import { BrowserRouter } from "react-router-dom";
import StoreContextProvider from "./contexts/ContextStore.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StoreContextProvider>
      <App />
    </StoreContextProvider>
  </BrowserRouter>
);
