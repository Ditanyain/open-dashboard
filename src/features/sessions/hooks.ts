import { useEffect, useState } from "react";
import { useAuth } from "@/features/authentications/useAuth";
import { deleteOtherSessionsRequest, getSessionsRequest } from "./api";
import type { SessionItem } from "./types";

export const useSessions = () => {
  const { accessToken } = useAuth();

  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accessToken) {
      setLoading(false);
      return;
    }

    const run = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getSessionsRequest(accessToken);
        setSessions(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [accessToken]);

  return {
    sessions,
    loading,
    error,
  };
};

export const useDeleteOtherSessions = () => {
  const { accessToken } = useAuth();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const revokeOtherSessions = async (password: string) => {
    setLoading(true);
    setError(null);

    try {
      await deleteOtherSessionsRequest(accessToken, { password });
    } catch (err) {
      setError((err as Error).message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    revokeOtherSessions,
    loading,
    error,
  };
};
