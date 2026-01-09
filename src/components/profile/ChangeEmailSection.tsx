import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useUpdateEmail } from "@/features/profile/hooks";
import { toast } from "sonner";

const ChangeEmailSection = () => {
  const [newEmail, setNewEmail] = useState("");
  const [password, setPassword] = useState("");

  const { updateEmail, loading } = useUpdateEmail();

  const handleUpdateEmail = async () => {
    const trimmedEmail = newEmail.trim();
    const trimmedPass = password.trim();

    if (!trimmedEmail || !trimmedPass) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await updateEmail(trimmedPass, trimmedEmail);

      toast.success("Email updated successfully");

      setNewEmail("");
      setPassword("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to update email";
      toast.error(message);
    }
  };

  const disableButton = loading || !newEmail.trim() || !password.trim();

  return (
    <section>
      <h3 className="font-semibold text-base">Change Email</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Enter your current password before updating your email address.
      </p>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="newEmail">New Email</FieldLabel>
          <Input
            id="newEmail"
            type="email"
            placeholder="your@email.com"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="currentPasswordEmail">
            Current Password
          </FieldLabel>
          <Input
            id="currentPasswordEmail"
            type="password"
            placeholder="Your current password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>

        <Field>
          <Button
            variant="outline"
            onClick={handleUpdateEmail}
            disabled={disableButton}
          >
            Update Email
          </Button>
        </Field>
      </FieldGroup>
    </section>
  );
};

export { ChangeEmailSection };
