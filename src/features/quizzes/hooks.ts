import { useEffect, useRef, useState } from "react";
import {
  getQuizzesSummary,
  getQuestions,
  deleteQuestion as apiDeleteQuestion,
  getQuestionDetail,
} from "./api";
import type {
  QuestionDetail,
  QuizzesSummary,
  QuestionListResponse,
} from "./types";
import { useAuth } from "@/features/authentications/useAuth";

export const useQuizzes = ({
  tutorialId,
  page,
  limit,
}: {
  tutorialId?: string | number;
  page?: number;
  limit?: number;
} = {}) => {
  const { accessToken } = useAuth();

  const [summary, setSummary] = useState<QuizzesSummary | null>(null);
  const [questions, setQuestions] = useState<QuestionListResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const [reloadKey, setReloadKey] = useState(0);

  const refetch = () => {
    setReloadKey((prev) => prev + 1);
  };

  const hasFetchedSummaryRef = useRef(false);

  useEffect(() => {
    if (!accessToken || hasFetchedSummaryRef.current) return;

    hasFetchedSummaryRef.current = true;

    const run = async () => {
      try {
        setLoading(true);
        const data = await getQuizzesSummary(accessToken);
        setSummary(data);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [accessToken]);

  const lastParamsKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!accessToken) {
      setLoading(false);
      return;
    }

    const paramsKey = JSON.stringify({ tutorialId, page, limit, reloadKey });

    if (lastParamsKeyRef.current === paramsKey) {
      return;
    }

    lastParamsKeyRef.current = paramsKey;

    const run = async () => {
      try {
        setLoading(true);
        const data = await getQuestions(accessToken, {
          tutorialId,
          page,
          limit,
        });
        setQuestions(data);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [accessToken, tutorialId, page, limit, reloadKey]);

  const removeQuestion = async (questionId: string) => {
    if (!accessToken) return;
    await apiDeleteQuestion(accessToken, questionId);
  };

  return {
    summary,
    questions,
    loading,
    error,
    removeQuestion,
    refetch,
  };
};

export const useQuestionDetail = (questionId: string) => {
  const { accessToken } = useAuth();

  const [detail, setDetail] = useState<QuestionDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const lastQuestionIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!accessToken || !questionId) return;

    if (lastQuestionIdRef.current === questionId) {
      return;
    }

    lastQuestionIdRef.current = questionId;

    const run = async () => {
      try {
        setLoading(true);
        const data = await getQuestionDetail(accessToken, questionId);
        setDetail(data);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [accessToken, questionId]);

  return { detail, loading, error };
};
