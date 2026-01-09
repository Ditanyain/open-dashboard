import axios from "axios";
import type {
  QuizzesSummary,
  QuestionListResponse,
  QuestionDetail,
} from "./types";

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;

export const getQuizzesSummary = async (accessToken: string) => {
  const res = await axios.get(`${BASE_URL}/api/dashboard/quizzes/summary`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return res.data.data as QuizzesSummary;
};

export const getQuestions = async (
  accessToken: string,
  params: {
    tutorialId?: string | number;
    page?: number;
    limit?: number;
  }
) => {
  const res = await axios.get(`${BASE_URL}/api/dashboard/quizzes/questions`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    params: {
      tutorial_id: params.tutorialId,
      page: params.page,
      limit: params.limit,
    },
  });

  return res.data as QuestionListResponse;
};

export const getQuestionDetail = async (
  accessToken: string,
  questionId: string
) => {
  const res = await axios.get(
    `${BASE_URL}/api/dashboard/quizzes/questions/${questionId}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return res.data.data as QuestionDetail;
};

export const deleteQuestion = async (
  accessToken: string,
  questionId: string
) => {
  await axios.delete(
    `${BASE_URL}/api/dashboard/quizzes/questions/${questionId}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
};
