import React, { useEffect, useState, useCallback, type ReactNode } from "react";
import type {
  AuthContextValue,
  AuthState,
  AuthTokens,
  LoginPayload,
} from "./types";
import {
  loginRequest,
  getMeRequest,
  refreshAccessTokenRequest,
  logoutRequest,
} from "./api";
import { AuthContext } from "./AuthContext";

const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isLoading: true,
  isAuthenticated: false,
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, setState] = useState<AuthState>(initialState);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadTokensFromStorage = (): AuthTokens | null => {
    const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
    const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    if (!accessToken || !refreshToken) return null;
    return { accessToken, refreshToken };
  };

  const saveTokensToStorage = (tokens: AuthTokens) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  };

  const clearTokensFromStorage = () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  };

  const setAuthState = (partial: Partial<AuthState>) => {
    setState((prev) => ({
      ...prev,
      ...partial,
    }));
  };

  const login = useCallback(async ({ email, password }: LoginPayload) => {
    try {
      const tokens = await loginRequest({ email, password });

      saveTokensToStorage(tokens);

      const user = await getMeRequest(tokens.accessToken);

      setAuthState({
        user,
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        isAuthenticated: true,
      });
    } catch (error) {
      clearTokensFromStorage();
      setAuthState({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
      });
      throw error;
    }
  }, []);

  const refreshAccessToken = useCallback(async (): Promise<string | null> => {
    if (isRefreshing) return state.accessToken;

    const refreshToken =
      state.refreshToken ?? localStorage.getItem(REFRESH_TOKEN_KEY);

    if (!refreshToken) {
      setAuthState({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
      });
      clearTokensFromStorage();
      return null;
    }

    try {
      setIsRefreshing(true);

      const newAccessToken = await refreshAccessTokenRequest(refreshToken);

      setAuthState({ accessToken: newAccessToken, isAuthenticated: true });
      localStorage.setItem(ACCESS_TOKEN_KEY, newAccessToken);

      return newAccessToken;
    } catch {
      clearTokensFromStorage();
      setAuthState({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
      });
      return null;
    } finally {
      setIsRefreshing(false);
    }
  }, [isRefreshing, state.refreshToken, state.accessToken]);

  const logout = useCallback(async () => {
    const refreshToken =
      state.refreshToken ?? localStorage.getItem(REFRESH_TOKEN_KEY);

    if (refreshToken) {
      await logoutRequest(refreshToken);
    }

    clearTokensFromStorage();
    setAuthState({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
    });
  }, [state.refreshToken]);

  const authFetch = useCallback(
    async (input: RequestInfo | URL, init: RequestInit = {}) => {
      const attachToken = (token: string | null, baseInit: RequestInit) => {
        if (!token) return baseInit;
        return {
          ...baseInit,
          headers: {
            ...(baseInit.headers || {}),
            Authorization: `Bearer ${token}`,
          },
        };
      };

      let token = state.accessToken;
      let response = await fetch(input, attachToken(token, init));

      if (response.status !== 401) {
        return response;
      }

      const newToken = await refreshAccessToken();
      if (!newToken) {
        return response;
      }

      token = newToken;
      response = await fetch(input, attachToken(token, init));
      return response;
    },
    [state.accessToken, refreshAccessToken]
  );

  useEffect(() => {
    if (!state.refreshToken) return;

    const interval = setInterval(() => {
      refreshAccessToken();
    }, 60 * 1000);

    return () => clearInterval(interval);
  }, [state.refreshToken, refreshAccessToken]);

  useEffect(() => {
    const initAuth = async () => {
      const tokens = loadTokensFromStorage();
      if (!tokens) {
        setAuthState({ isLoading: false });
        return;
      }

      try {
        const newAccessToken = await refreshAccessTokenRequest(
          tokens.refreshToken
        );
        localStorage.setItem(ACCESS_TOKEN_KEY, newAccessToken);

        const user = await getMeRequest(newAccessToken);

        setAuthState({
          user,
          accessToken: newAccessToken,
          refreshToken: tokens.refreshToken,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch {
        clearTokensFromStorage();
        setAuthState({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    void initAuth();
  }, []);

  const value: AuthContextValue = {
    ...state,
    login,
    logout,
    refreshAccessToken,
    authFetch,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
