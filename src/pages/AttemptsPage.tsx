import React, { useState } from "react";
import { AppHeader } from "@/components/commons/AppHeader";
import { AttemptsTable } from "@/components/attempts/AttemptsTable";
import { useAttemptsList } from "@/features/attempts/hooks";
import type { AttemptsFilter } from "@/features/attempts/types";

const AttemptsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [tutorialId, setTutorialId] = useState<number | string | undefined>(
    undefined
  );
  const [userId, setUserId] = useState<number | string | undefined>(undefined);
  const [status, setStatus] = useState<string | undefined>(undefined);

  const filters: AttemptsFilter = {
    tutorialId,
    userId,
    status,
    page,
    limit,
  };

  const { data: attempts, loading, error } = useAttemptsList(filters);

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleChangeLimit = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleChangeFilters = (next: AttemptsFilter) => {
    setTutorialId(next.tutorialId);
    setUserId(next.userId);
    setStatus(next.status);
    setPage(1);
  };

  console.log(attempts);

  return (
    <>
      <AppHeader pageName="Attempts" />

      <div className="py-6">
        {error && (
          <p className="px-4 text-sm text-red-600">
            Failed to load attempts: {error}
          </p>
        )}

        <AttemptsTable
          attempts={attempts}
          loading={loading}
          page={page}
          limit={limit}
          filters={filters}
          onChangePage={handleChangePage}
          onChangeLimit={handleChangeLimit}
          onChangeFilters={handleChangeFilters}
        />
      </div>
    </>
  );
};

export default AttemptsPage;
