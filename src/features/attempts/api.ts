import axios from "axios";
import type {
  ApiResponse,
  AttemptsSummary,
  AttemptsHistoryItem,
  AttemptsListData,
  AttemptDetail,
  AttemptsFilter,
} from "./types";

const BACKEND_BASE_URL =
  import.meta.env.VITE_BACKEND_BASE_URL ?? "http://localhost:5000";

const DASHBOARD_BASE_URL = "/api/dashboard";

const dashboardApi = axios.create({
  baseURL: BACKEND_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

interface ErrorDataShape {
  message?: string;
  error?: string;
}

function isErrorData(data: unknown): data is ErrorDataShape {
  return (
    typeof data === "object" &&
    data !== null &&
    ("message" in data || "error" in data)
  );
}

function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (isErrorData(data)) {
      return data.message || data.error || error.message || "Request failed";
    }

    return error.message || "Request failed";
  }

  return "Unknown error";
}

function authHeaders(accessToken?: string) {
  if (!accessToken) return {};
  return {
    Authorization: `Bearer ${accessToken}`,
  };
}

export const getAttemptsSummaryRequest = async (
  accessToken?: string
): Promise<AttemptsSummary> => {
  try {
    const res = await dashboardApi.get<ApiResponse<AttemptsSummary>>(
      `${DASHBOARD_BASE_URL}/attempts/summary`,
      {
        headers: authHeaders(accessToken),
      }
    );

    return res.data.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error));
  }
};

export const getAttemptsHistoryRequest = async (
  accessToken: string | undefined,
  days = 7
): Promise<AttemptsHistoryItem[]> => {
  try {
    const res = await dashboardApi.get<ApiResponse<AttemptsHistoryItem[]>>(
      `${DASHBOARD_BASE_URL}/attempts/history`,
      {
        headers: authHeaders(accessToken),
        params: { days },
      }
    );

    return res.data.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error));
  }
};

export const getAttemptsListRequest = async (
  accessToken: string | undefined,
  filters: AttemptsFilter = {}
): Promise<AttemptsListData> => {
  try {
    const params: Record<string, string | number> = {};

    if (filters.tutorialId !== undefined) {
      params.tutorial_id = filters.tutorialId;
    }
    if (filters.userId !== undefined) {
      params.user_id = filters.userId;
    }
    if (filters.status !== undefined) {
      params.status = filters.status;
    }
    if (filters.page !== undefined) {
      params.page = filters.page;
    }
    if (filters.limit !== undefined) {
      params.limit = filters.limit;
    }

    const res = await dashboardApi.get(`${DASHBOARD_BASE_URL}/attempts`, {
      headers: authHeaders(accessToken),
      params,
    });

    return res.data as AttemptsListData;
  } catch (error) {
    throw new Error(extractErrorMessage(error));
  }
};

export const getAttemptDetailRequest = async (
  accessToken: string | undefined,
  attemptId: string
): Promise<AttemptDetail> => {
  try {
    const res = await dashboardApi.get<ApiResponse<AttemptDetail>>(
      `${DASHBOARD_BASE_URL}/attempts/${attemptId}`,
      {
        headers: authHeaders(accessToken),
      }
    );

    return res.data.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error));
  }
};
