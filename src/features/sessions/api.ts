import axios from "axios";
import type { SessionsResponse, SessionItem } from "./types";

const BACKEND_BASE_URL =
  import.meta.env.VITE_BACKEND_BASE_URL ?? "http://localhost:5000";

const SESSIONS_URL = "/api/authentications/sessions";

const api = axios.create({
  baseURL: BACKEND_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message
    );
  }
  return "Unknown error";
}

export const getSessionsRequest = async (
  accessToken: string | undefined
): Promise<SessionItem[]> => {
  try {
    const res = await api.get<SessionsResponse>(SESSIONS_URL, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return res.data.data.sessions;
  } catch (error) {
    throw new Error(extractErrorMessage(error));
  }
};

export const deleteOtherSessionsRequest = async (
  accessToken: string | null,
  payload: { password: string }
): Promise<void> => {
  try {
    await api.delete(SESSIONS_URL, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      data: payload,
    });
  } catch (error) {
    throw new Error(extractErrorMessage(error));
  }
};
