import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Button } from "../ui/button";
import type { QuestionListResponse } from "@/features/quizzes/types";

const QuestionsTableFooter = ({
  questions,
  page,
  onChangePage,
}: {
  questions: QuestionListResponse;
  page: number;
  onChangePage: (page: number) => void;
}) => {
  const totalPages = questions.meta.totalPages;

  return (
    <div className="flex items-center justify-between">
      <div className="flex text-muted-foreground flex-1 text-sm">
        Total {questions.meta.totalItems} questions
      </div>
      <div className="flex w-full items-center gap-8 lg:w-fit">
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="flex w-fit items-center justify-center text-sm font-medium">
            Page {page} of {totalPages}
          </div>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            disabled={page === 1}
            onClick={() => onChangePage(1)}
          >
            <ChevronsLeft />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            disabled={page === 1}
            onClick={() => onChangePage(page - 1)}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            disabled={page === totalPages}
            onClick={() => onChangePage(page + 1)}
          >
            <ChevronRight />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            disabled={page === totalPages}
            onClick={() => onChangePage(totalPages)}
          >
            <ChevronsRight />
          </Button>
        </div>
      </div>
    </div>
  );
};

export { QuestionsTableFooter };
