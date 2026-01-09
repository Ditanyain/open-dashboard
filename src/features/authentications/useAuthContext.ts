import { useContext } from "react";
import type { AuthContextValue } from "./types";
import { AuthContext } from "./AuthContext";

export const useAuthContext = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return ctx;
};
