import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_BACKEND_BASE_URL ?? "http://localhost:5000";

const ADMIN_URL = "/api/administrators";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const authHeaders = (accessToken?: string) =>
  accessToken
    ? {
        Authorization: `Bearer ${accessToken}`,
      }
    : {};

const extractErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Request failed"
    );
  }
  return "Unknown error";
};

export const updateProfileRequest = async (
  accessToken: string,
  payload: { name: string }
) => {
  try {
    const res = await api.put(`${ADMIN_URL}`, payload, {
      headers: authHeaders(accessToken),
    });
    return res.data;
  } catch (err) {
    throw new Error(extractErrorMessage(err));
  }
};

export const updateEmailRequest = async (
  accessToken: string,
  payload: { password: string; newEmail: string }
) => {
  try {
    const res = await api.put(`${ADMIN_URL}/email`, payload, {
      headers: authHeaders(accessToken),
    });
    return res.data;
  } catch (err) {
    throw new Error(extractErrorMessage(err));
  }
};

export const updatePasswordRequest = async (
  accessToken: string,
  payload: { oldPassword: string; newPassword: string }
) => {
  try {
    const res = await api.put(`${ADMIN_URL}/password`, payload, {
      headers: authHeaders(accessToken),
    });
    return res.data;
  } catch (err) {
    throw new Error(extractErrorMessage(err));
  }
};
