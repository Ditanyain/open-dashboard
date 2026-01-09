import { Button } from "@/components/ui/button";
import type { QuizGenerationsMeta } from "@/features/quiz-generations/types";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

export const QuizGenerationsTableFooter = ({
  meta,
  page,
  onChangePage,
}: {
  meta: QuizGenerationsMeta;
  page: number;
  onChangePage: (newPage: number) => void;
}) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex text-muted-foreground flex-1 text-sm">
        Total {meta.totalItems} generations
      </div>
      <div className="flex w-full items-center gap-8 lg:w-fit">
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="flex w-fit items-center justify-center text-sm font-medium">
            Page {page} of {meta.totalPages}
          </div>

          <div className="flex gap-2">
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
              disabled={page === meta.totalPages}
              onClick={() => onChangePage(page + 1)}
            >
              <ChevronRight />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              disabled={page === meta.totalPages}
              onClick={() => onChangePage(meta.totalPages)}
            >
              <ChevronsRight />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
