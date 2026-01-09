import React, { useState } from "react";
import { AppHeader } from "@/components/commons/AppHeader";
import { useQuizGenerations } from "@/features/quiz-generations/hooks";
import { QuizGenerationsTable } from "@/components/quiz-generations/QuizGenerationsTable";

const QuizGenerationsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [tutorialId, setTutorialId] = useState<number | undefined>(undefined);

  const { data, loading } = useQuizGenerations({
    page,
    limit,
    tutorialId,
  });

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleChangeLimit = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleApplyFilter = (newTutorialId?: number) => {
    setTutorialId(newTutorialId);
    setPage(1);
  };

  return (
    <>
      <AppHeader pageName="Quiz Generations" />

      <div className="py-6">
        <QuizGenerationsTable
          generations={data}
          loading={loading}
          page={page}
          limit={limit}
          tutorialId={tutorialId}
          onChangePage={handleChangePage}
          onChangeLimit={handleChangeLimit}
          onApplyFilter={handleApplyFilter}
        />
      </div>
    </>
  );
};

export default QuizGenerationsPage;
