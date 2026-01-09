import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useUpdatePassword } from "@/features/profile/hooks";
import { toast } from "sonner";

const ChangePasswordSection = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { updatePassword, loading } = useUpdatePassword();

  const handleUpdatePassword = async () => {
    const oldPass = oldPassword.trim();
    const newPass = newPassword.trim();
    const confirmPass = confirmPassword.trim();

    if (!oldPass || !newPass || !confirmPass) {
      toast.error("Please fill in all fields");
      return;
    }

    if (newPass !== confirmPass) {
      toast.error("New password and confirmation do not match");
      return;
    }

    try {
      await updatePassword(oldPass, newPass);

      toast.success("Password updated successfully");

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to update password";
      toast.error(message);
    }
  };

  const disableButton =
    loading ||
    !oldPassword.trim() ||
    !newPassword.trim() ||
    !confirmPassword.trim() ||
    newPassword !== confirmPassword;

  return (
    <section>
      <h3 className="font-semibold text-base">Change Password</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Set a new password for your account.
      </p>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="oldPassword">Old Password</FieldLabel>
          <Input
            id="oldPassword"
            type="password"
            placeholder="Your old password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
          <Input
            id="newPassword"
            type="password"
            placeholder="Enter a strong password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="confirmPassword">
            Confirm New Password
          </FieldLabel>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </Field>

        <Field>
          <Button
            variant="outline"
            onClick={handleUpdatePassword}
            disabled={disableButton}
          >
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </Field>
      </FieldGroup>
    </section>
  );
};

export { ChangePasswordSection };
