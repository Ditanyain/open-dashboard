import React from "react";
import { AppHeader } from "@/components/commons/AppHeader";
import { useAdministrators } from "@/features/administrators/hooks";
import { AdministratorsTable } from "@/components/administrators/AdministratorsTable";
import { toast } from "sonner";

const AdministratorsPage: React.FC = () => {
  const {
    administrators,
    loading,
    createAdministrator,
    deleteAdministrator,
    refetch,
  } = useAdministrators();

  const handleDeleteAdministrator = async (id: string) => {
    try {
      await deleteAdministrator(id);
      toast.success("Administrator deleted successfully");
      refetch();
    } catch {
      toast.error("Failed to delete administrator");
    }
  };

  const handleCreateAdministrator = async (payload: {
    name: string;
    email: string;
    password: string;
  }) => {
    try {
      await createAdministrator(payload);
      toast.success("Administrator created successfully");
      refetch();
    } catch {
      toast.error("Failed to create administrator");
    }
  };

  return (
    <>
      <AppHeader pageName="Administrators" />

      <div className="py-6">
        <AdministratorsTable
          administrators={administrators}
          loading={loading}
          onDelete={handleDeleteAdministrator}
          onCreate={handleCreateAdministrator}
        />
      </div>
    </>
  );
};

export default AdministratorsPage;
