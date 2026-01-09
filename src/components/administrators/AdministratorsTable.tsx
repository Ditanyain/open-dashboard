import { useState } from "react";
import { Button } from "@/components/ui/button";

import type { Administrator } from "@/features/administrators/types";
import { AdministratorsDataTable } from "./AdministratorsDataTable";
import { AdministratorDeleteDialog } from "./AdministratorDeleteDialog";
import { AdministratorAddDialog } from "./AdministratorAddDialog";
import { Plus } from "lucide-react";

interface AdministratorsTableProps {
  administrators: Administrator[] | null;
  loading: boolean;
  onDelete: (id: string) => void;
  onCreate: (payload: {
    name: string;
    email: string;
    password: string;
  }) => void;
}

const AdministratorsTable = ({
  administrators,
  loading,
  onDelete,
  onCreate,
}: AdministratorsTableProps) => {
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [openAdd, setOpenAdd] = useState(false);

  const handleDeleteClick = (id: string) => {
    setSelectedId(id);
    setOpenDelete(true);
  };

  return (
    <div className="flex-1 outline-none relative flex flex-col gap-4 overflow-auto px-4 lg:px-6">
      <div className="flex items-center justify-end gap-4">
        <Button size="sm" variant="outline" onClick={() => setOpenAdd(true)}>
          <Plus />
          Add administrator
        </Button>
      </div>

      <AdministratorsDataTable
        administrators={administrators}
        loading={loading}
        limit={10}
        onDeleteClick={handleDeleteClick}
      />

      {selectedId && (
        <AdministratorDeleteDialog
          open={openDelete}
          onOpenChange={setOpenDelete}
          administratorId={selectedId}
          onConfirmDelete={(id) => {
            onDelete(id);
            setOpenDelete(false);
            setSelectedId(null);
          }}
        />
      )}

      <AdministratorAddDialog
        open={openAdd}
        onOpenChange={setOpenAdd}
        onCreate={onCreate}
      />
    </div>
  );
};

export { AdministratorsTable };
