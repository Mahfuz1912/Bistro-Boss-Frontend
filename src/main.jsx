import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./component/roter/router.jsx";
import AuthProvider from "./component/AuthProvider/AuthProvider.jsx";
import PreferencesProvider from "./context/PreferencesProvider.jsx";
import BranchProvider from "./context/BranchProvider.jsx";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <PreferencesProvider>
        <BranchProvider>
          <AuthProvider>
            <RouterProvider router={router} />
            <ToastContainer />
          </AuthProvider>
        </BranchProvider>
      </PreferencesProvider>
    </HelmetProvider>
  </QueryClientProvider>,
);
