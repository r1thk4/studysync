import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App.jsx";
import ModalProvider from "./context/ModalProvider.jsx";
import ModalContainer from "./components/Modal/ModalContainer.jsx";
import { SocketProvider } from "./context/SocketContext";
import { AuthProvider } from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SocketProvider>
          <ModalProvider>
            <ModalContainer />
            <App />
          </ModalProvider>
        </SocketProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
