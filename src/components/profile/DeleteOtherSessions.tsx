import { useState } from "react";
import { toast } from "sonner";

import { Button } from "../ui/button";
import { Field, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

import { useDeleteOtherSessions } from "@/features/sessions/hooks";

const DeleteOtherSessions = () => {
  const [password, setPassword] = useState("");

  const { revokeOtherSessions, loading, error } = useDeleteOtherSessions();

  const handleSubmit = async () => {
    if (!password || loading) return;

    try {
      await revokeOtherSessions(password);
      setPassword("");
      toast.success("Success logout from other sessions");
    } catch (err) {
      toast.error((err as Error).message || "Failed to logout other sessions");
    }
  };

  return (
    <FieldGroup className="mt-4">
      <Field>
        <FieldLabel>Logout From Other Sessions</FieldLabel>

        <Input
          id="currentPasswordEmail"
          type="password"
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
        />

        <Button onClick={handleSubmit} disabled={loading || !password}>
          {loading ? "Logging out..." : "Logout"}
        </Button>

        {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
      </Field>
    </FieldGroup>
  );
};

export { DeleteOtherSessions };
