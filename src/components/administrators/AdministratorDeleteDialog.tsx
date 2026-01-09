import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface AdministratorDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  administratorId: string;
  onConfirmDelete: (id: string) => void;
}

const AdministratorDeleteDialog = ({
  open,
  onOpenChange,
  administratorId,
  onConfirmDelete,
}: AdministratorDeleteDialogProps) => {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this administrator?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This administrator account will be
            permanently removed from the system.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>

          <AlertDialogAction
            className="bg-red-600 hover:bg-red-700"
            onClick={() => onConfirmDelete(administratorId)}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export { AdministratorDeleteDialog };
