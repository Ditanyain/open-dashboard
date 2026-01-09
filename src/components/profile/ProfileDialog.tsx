import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

import { UpdateProfileSection } from "./UpdateProfileSection";
import { ChangeEmailSection } from "./ChangeEmailSection";
import { ChangePasswordSection } from "./ChangePasswordSection";
import { SessionsSection } from "./SessionsSection";

const ProfileDialog = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle>Profile Settings</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[60vh] w-full">
          <div className="space-y-8 px-6 pb-6">
            <UpdateProfileSection />
            <Separator />
            <ChangeEmailSection />
            <Separator />
            <ChangePasswordSection />
            <Separator />
            <SessionsSection />
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export { ProfileDialog };
