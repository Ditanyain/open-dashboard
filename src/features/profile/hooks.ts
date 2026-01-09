import { useState } from "react";
import { useAuth } from "@/features/authentications/useAuth";
import {
  updateProfileRequest,
  updateEmailRequest,
  updatePasswordRequest,
} from "./api";

export const useUpdateProfile = () => {
  const { accessToken } = useAuth();
  const [loading, setLoading] = useState(false);

  const updateProfile = async (name: string) => {
    if (!accessToken) throw new Error("Not authenticated");

    setLoading(true);
    try {
      const res = await updateProfileRequest(accessToken, { name });
      return res;
    } finally {
      setLoading(false);
    }
  };

  return { updateProfile, loading };
};

export const useUpdateEmail = () => {
  const { accessToken } = useAuth();
  const [loading, setLoading] = useState(false);

  const updateEmail = async (password: string, newEmail: string) => {
    if (!accessToken) throw new Error("Not authenticated");

    setLoading(true);
    try {
      const res = await updateEmailRequest(accessToken, {
        password,
        newEmail,
      });
      return res;
    } finally {
      setLoading(false);
    }
  };

  return { updateEmail, loading };
};

export const useUpdatePassword = () => {
  const { accessToken } = useAuth();
  const [loading, setLoading] = useState(false);

  const updatePassword = async (oldPassword: string, newPassword: string) => {
    if (!accessToken) throw new Error("Not authenticated");

    setLoading(true);
    try {
      const res = await updatePasswordRequest(accessToken, {
        oldPassword,
        newPassword,
      });
      return res;
    } finally {
      setLoading(false);
    }
  };

  return { updatePassword, loading };
};
