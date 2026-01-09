import { useEffect, useState } from "react";
import { useAuth } from "@/features/authentications/useAuth";
import type {
  Administrator,
  AdministratorsListData,
  CreateAdministratorPayload,
} from "./types";
import {
  getAdministratorsRequest,
  createAdministratorRequest,
  deleteAdministratorRequest,
} from "./api";

export const useAdministrators = () => {
  const { accessToken } = useAuth();

  const [administrators, setAdministrators] = useState<Administrator[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = () => {
    setReloadKey((prev) => prev + 1);
  };

  useEffect(() => {
    if (!accessToken) return;

    const run = async () => {
      try {
        setLoading(true);
        const data: AdministratorsListData = await getAdministratorsRequest(
          accessToken
        );
        setAdministrators(data.administrators);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, [accessToken, reloadKey]);

  const createAdministrator = async (payload: CreateAdministratorPayload) => {
    if (!accessToken) {
      throw new Error("No access token");
    }

    const result = await createAdministratorRequest(accessToken, payload);

    setAdministrators((prev) => [...prev, result.administrator]);

    return result.administrator;
  };

  const deleteAdministrator = async (administratorId: string) => {
    if (!accessToken) {
      throw new Error("No access token");
    }

    await deleteAdministratorRequest(accessToken, administratorId);

    setAdministrators((prev) =>
      prev.filter((admin) => admin.id !== administratorId)
    );
  };

  return {
    administrators,
    loading,
    error,
    refetch,
    createAdministrator,
    deleteAdministrator,
  };
};
