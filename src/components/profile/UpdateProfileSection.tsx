import { useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/authentications/useAuth";
import { useUpdateProfile } from "@/features/profile/hooks";
import { toast } from "sonner";

const UpdateProfileSection = () => {
  const { user } = useAuth();
  const { updateProfile, loading } = useUpdateProfile();

  const [name, setName] = useState(user?.name ?? "");

  const handleUpdateProfile = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;

    try {
      await updateProfile(trimmed);
      toast.success("Profile updated successfully");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to update profile";
      toast.error(message);
    }
  };

  const isDisabled =
    loading || !name.trim() || name.trim() === (user?.name ?? "").trim();

  return (
    <section>
      <h3 className="font-semibold text-base">Profile</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Update your public information
      </p>

      <FieldGroup>
        <Field>
          <div className="flex justify-center w-full">
            <Avatar className="h-16 w-16 rounded-full overflow-hidden bg-red-50">
              <AvatarImage
                src={`https://api.dicebear.com/9.x/initials/svg?seed=${user?.name}`}
                className="object-cover"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
        </Field>

        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" defaultValue={user?.email ?? ""} readOnly />
          <FieldDescription>
            Email can be changed in the section below.
          </FieldDescription>
        </Field>

        <Field>
          <Button
            variant="outline"
            onClick={handleUpdateProfile}
            disabled={isDisabled}
          >
            Update Profile
          </Button>
        </Field>
      </FieldGroup>
    </section>
  );
};

export { UpdateProfileSection };
