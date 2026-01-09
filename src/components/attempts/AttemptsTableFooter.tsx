import { Button } from "../ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import type { AttemptsListData } from "@/features/attempts/types";

const AttemptsTableFooter = ({
  attempts,
  page,
  onChangePage,
}: {
  attempts: AttemptsListData;
  page: number;
  onChangePage: (page: number) => void;
}) => {
  const totalPages = attempts.meta.totalPages;

  return (
    <div className="flex items-center justify-between">
      <div className="text-muted-foreground flex-1 text-sm">
        Total {attempts.meta.totalItems} attempts
      </div>

      <div className="flex w-full items-center gap-8 lg:w-fit">
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="flex w-fit items-center justify-center text-sm font-medium">
            Page {page} of {totalPages || 1}
          </div>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              disabled={page === 1}
              onClick={() => onChangePage(1)}
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              disabled={page === 1}
              onClick={() => onChangePage(page - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              disabled={page === totalPages}
              onClick={() => onChangePage(page + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              disabled={page === totalPages}
              onClick={() => onChangePage(totalPages)}
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export { AttemptsTableFooter };
