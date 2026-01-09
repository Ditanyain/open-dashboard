import axios from "axios";
import type { QuizGenerationItem, QuizGenerationsListData } from "./types";

const BASE_URL =
  import.meta.env.VITE_BACKEND_BASE_URL ?? "http://localhost:5000";

const QUIZ_GENERATIONS_URL = "/api/dashboard/quizzes/generations";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

function authHeaders(accessToken?: string) {
  if (!accessToken) return {};
  return {
    Authorization: `Bearer ${accessToken}`,
  };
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

interface QuizGenerationApiItem {
  id: string;
  tutorial_id: number;
  completed_batches: number;
  total_batches: number;
  status: string;
  lock_until: string;
  created_at: string;
  updated_at: string;
}

interface QuizGenerationsApiResponse {
  status: string;
  message: string;
  data: QuizGenerationApiItem[];
  meta: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
  };
}

const mapGenerationItem = (
  item: QuizGenerationApiItem
): QuizGenerationItem => ({
  id: item.id,
  tutorialId: item.tutorial_id,
  completedBatches: item.completed_batches,
  totalBatches: item.total_batches,
  status: item.status as QuizGenerationItem["status"],
  lockUntil: item.lock_until,
  createdAt: item.created_at,
  updatedAt: item.updated_at,
});

export const getQuizGenerationsRequest = async (
  accessToken: string,
  params: {
    page?: number;
    limit?: number;
    tutorialId?: number;
  } = {}
): Promise<QuizGenerationsListData> => {
  try {
    const queryParams: Record<string, string | number> = {};

    if (params.page !== undefined) queryParams.page = params.page;
    if (params.limit !== undefined) queryParams.limit = params.limit;
    if (params.tutorialId !== undefined) {
      queryParams.tutorial_id = params.tutorialId;
    }

    const res = await api.get<QuizGenerationsApiResponse>(
      QUIZ_GENERATIONS_URL,
      {
        headers: authHeaders(accessToken),
        params: queryParams,
      }
    );

    const mappedData = res.data.data.map(mapGenerationItem);

    return {
      data: mappedData,
      meta: res.data.meta,
    };
  } catch (err) {
    throw new Error(extractErrorMessage(err));
  }
};
