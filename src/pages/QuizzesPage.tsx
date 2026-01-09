import React, { useState } from "react";
import { AppHeader } from "@/components/commons/AppHeader";
import { useQuizzes } from "@/features/quizzes/hooks";
import { QuestionsTable } from "@/components/quizzes/QuestionsTable";
import { toast } from "sonner";

const QuizzesPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [tutorialId, setTutorialId] = useState<number | undefined>(undefined);

  const { questions, loading, removeQuestion, refetch } = useQuizzes({
    tutorialId,
    page,
    limit,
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

  const handleDeleteQuestion = (questionId: string) => {
    try {
      removeQuestion(questionId);
      toast.success("Question deleted successfuly");
    } catch {
      toast.error("Failed delete question");
    } finally {
      refetch();
    }
  };

  return (
    <>
      <AppHeader pageName="Quizzes" />
      <div className="py-6">
        <QuestionsTable
          questions={questions}
          page={page}
          limit={limit}
          loading={loading}
          onChangePage={handleChangePage}
          onChangeLimit={handleChangeLimit}
          tutorialId={tutorialId}
          onApplyFilter={handleApplyFilter}
          onQuestionDelete={handleDeleteQuestion}
        />
      </div>
    </>
  );
};

export default QuizzesPage;
