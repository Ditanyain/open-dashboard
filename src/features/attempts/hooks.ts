import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/features/authentications/useAuth";
import type {
  AttemptsSummary,
  AttemptsHistoryItem,
  AttemptsListData,
  AttemptsFilter,
  AttemptDetail,
} from "./types";
import {
  getAttemptsSummaryRequest,
  getAttemptsHistoryRequest,
  getAttemptsListRequest,
  getAttemptDetailRequest,
} from "./api";

export const useAttemptsSummary = () => {
  const { accessToken } = useAuth();
  const [data, setData] = useState<AttemptsSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!accessToken || hasFetchedRef.current) return;

    hasFetchedRef.current = true;

    const run = async () => {
      try {
        setLoading(true);
        const summary = await getAttemptsSummaryRequest(accessToken);
        setData(summary);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [accessToken]);

  return { data, loading, error };
};

export const useAttemptsHistory = (days = 7) => {
  const { accessToken } = useAuth();
  const [data, setData] = useState<AttemptsHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const lastDaysRef = useRef<number | null>(null);

  useEffect(() => {
    if (!accessToken) return;

    if (lastDaysRef.current === days) {
      return;
    }

    lastDaysRef.current = days;

    const run = async () => {
      try {
        setLoading(true);
        const history = await getAttemptsHistoryRequest(accessToken, days);
        setData(history);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [accessToken, days]);

  return { data, loading, error };
};

export const useAttemptsList = (filters: AttemptsFilter) => {
  const { accessToken } = useAuth();
  const [data, setData] = useState<AttemptsListData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const { tutorialId, userId, status, page, limit } = filters;

  const filtersKey = JSON.stringify({
    tutorialId,
    userId,
    status,
    page,
    limit,
  });
  const lastFiltersKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!accessToken) {
      setLoading(false);
      return;
    }

    if (lastFiltersKeyRef.current === filtersKey) {
      return;
    }

    lastFiltersKeyRef.current = filtersKey;

    const run = async () => {
      try {
        setLoading(true);
        const result = await getAttemptsListRequest(accessToken, {
          tutorialId,
          userId,
          status,
          page,
          limit,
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
  }, [accessToken, filtersKey, tutorialId, userId, status, page, limit]);

  return { data, loading, error };
};

export const useAttemptDetail = (attemptId: string | undefined) => {
  const { accessToken } = useAuth();
  const [data, setData] = useState<AttemptDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(!!attemptId);
  const [error, setError] = useState<string | null>(null);

  const lastAttemptIdRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!accessToken || !attemptId) return;

    if (lastAttemptIdRef.current === attemptId) {
      return;
    }

    lastAttemptIdRef.current = attemptId;

    const run = async () => {
      try {
        setLoading(true);
        const detail = await getAttemptDetailRequest(accessToken, attemptId);
        setData(detail);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [accessToken, attemptId]);

  return { data, loading, error };
};
