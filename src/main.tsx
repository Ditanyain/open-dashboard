import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Router from "./router";
import "./style/index.css";
import { AuthProvider } from "./features/authentications/AuthProvider";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider attribute="class">
    <AuthProvider>
      <RouterProvider router={Router} />
      <Toaster />
    </AuthProvider>
  </ThemeProvider>
);
