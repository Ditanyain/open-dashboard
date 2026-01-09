import axios from "axios";
import type { AuthTokens, AuthUser, LoginPayload } from "./types";

const BACKEND_BASE_URL =
  import.meta.env.VITE_BACKEND_BASE_URL ?? "http://localhost:5000";

const AUTH_URL = "/api/authentications";

export const authApi = axios.create({
  baseURL: BACKEND_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const loginRequest = async (
  payload: LoginPayload
): Promise<AuthTokens> => {
  try {
    const res = await authApi.post(AUTH_URL, payload);
    return res.data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;

      if (status === 401) {
        throw new Error("Invalid email or password");
      }

      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message;

      throw new Error(msg || "An error occurred during the request");
    }

    throw new Error("An unknown error occurred");
  }
};

export const getMeRequest = async (accessToken: string): Promise<AuthUser> => {
  try {
    const res = await authApi.get(AUTH_URL, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return res.data.data;
  } catch {
    throw new Error("Failed to fetch current user");
  }
};

export const refreshAccessTokenRequest = async (
  refreshToken: string
): Promise<string> => {
  try {
    const res = await authApi.put(AUTH_URL, { refreshToken });
    return res.data.data.accessToken;
  } catch {
    throw new Error("Failed to refresh access token");
  }
};

export const logoutRequest = async (refreshToken: string): Promise<void> => {
  try {
    await authApi.delete(AUTH_URL, {
      data: { refreshToken },
    });
  } catch {
    // fallback: gagal logout di server → tetap clear storage dari client
  }
};
