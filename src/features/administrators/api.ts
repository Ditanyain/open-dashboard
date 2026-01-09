import axios from "axios";
import type {
  ApiResponse,
  AdministratorsListData,
  CreateAdministratorPayload,
  CreateAdministratorData,
} from "./types";

const BACKEND_BASE_URL =
  import.meta.env.VITE_BACKEND_BASE_URL ?? "http://localhost:5000";

const ADMINISTRATORS_URL = "/api/administrators";

export const administratorsApi = axios.create({
  baseURL: BACKEND_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

function authHeaders(accessToken?: string) {
  return accessToken
    ? {
        Authorization: `Bearer ${accessToken}`,
      }
    : {};
}

function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Request failed"
    );
  }
  return "Unknown error";
}

export const getAdministratorsRequest = async (
  accessToken?: string
): Promise<AdministratorsListData> => {
  try {
    const res = await administratorsApi.get<
      ApiResponse<AdministratorsListData>
    >(ADMINISTRATORS_URL, {
      headers: authHeaders(accessToken),
    });

    return res.data.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error));
  }
};

export const createAdministratorRequest = async (
  accessToken: string | undefined,
  payload: CreateAdministratorPayload
): Promise<CreateAdministratorData> => {
  try {
    const res = await administratorsApi.post<
      ApiResponse<CreateAdministratorData>
    >(ADMINISTRATORS_URL, payload, {
      headers: authHeaders(accessToken),
    });

    return res.data.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error));
  }
};

export const deleteAdministratorRequest = async (
  accessToken: string | undefined,
  administratorId: string
): Promise<void> => {
  try {
    await administratorsApi.delete<ApiResponse<unknown>>(
      `${ADMINISTRATORS_URL}/${administratorId}`,
      {
        headers: authHeaders(accessToken),
      }
    );
  } catch (error) {
    throw new Error(extractErrorMessage(error));
  }
};
