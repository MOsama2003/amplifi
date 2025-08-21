import React from "react";
import ReactDOM from "react-dom/client";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ChakraProvider } from "@chakra-ui/react";
import { createStandaloneToast } from "@chakra-ui/toast";
import AppRouter from "./routes/AppRouter";
import ApiClientProvider from "./services/Client";
import "./index.css";
import "@fontsource/manrope/200.css";
import "@fontsource/josefin-sans/100.css";
import "@fontsource/figtree";
import { theme } from "./utils/themeUtils";
import { AuthModalProvider } from "./context/AuthModalContext/AuthModalContext";
import AuthModal from "./components/modals/AuthModal/index.jsx";

const { ToastContainer } = createStandaloneToast();
const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <ApiClientProvider>
        <AuthModalProvider>
          <AppRouter />
          <AuthModal />
        </AuthModalProvider>
        <ToastContainer />
        <ReactQueryDevtools initialIsOpen={false} />
      </ApiClientProvider>
    </ChakraProvider>
  </React.StrictMode>
);
