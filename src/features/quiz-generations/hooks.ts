import { useEffect, useState } from "react";
import { useAuth } from "@/features/authentications/useAuth";
import type { QuizGenerationsFilter, QuizGenerationsListData } from "./types";
import { getQuizGenerationsRequest } from "./api";

export const useQuizGenerations = (filters: QuizGenerationsFilter = {}) => {
  const { accessToken } = useAuth();

  const [data, setData] = useState<QuizGenerationsListData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const { page, limit, tutorialId } = filters;

  useEffect(() => {
    if (!accessToken) {
      setLoading(false);
      return;
    }

    const run = async () => {
      try {
        setLoading(true);

        const result = await getQuizGenerationsRequest(accessToken, {
          page,
          limit,
          tutorialId,
        });

        setData(result);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [accessToken, page, limit, tutorialId]);

  return { data, loading, error };
};
