import { useState } from "react";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Popover, PopoverTrigger, PopoverContent } from "../ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Sliders } from "lucide-react";

import { QuestionsDataTable } from "./QuestionsDataTable";
import { QuestionsTableFooter } from "./QuestionsTableFooter";

import { QuestionDeleteDialog } from "./QuestionDeleteDialog";

import type { QuestionListResponse } from "@/features/quizzes/types";
import { useQuestionDetail } from "@/features/quizzes/hooks";
import { QuestionDetailDialog } from "./QuestionDetailDialog";

const QuestionsTable = ({
  questions,
  page,
  limit,
  tutorialId,
  loading,
  onChangePage,
  onChangeLimit,
  onApplyFilter,
  onQuestionDelete,
}: {
  questions: QuestionListResponse | null;
  page: number;
  limit: number;
  tutorialId?: number;
  loading: boolean;
  onChangePage: (page: number) => void;
  onChangeLimit: (limit: number) => void;
  onApplyFilter: (tutorialId?: number) => void;
  onQuestionDelete: (questionId: string) => void;
}) => {
  const [tutorialIdInput, setTutorialIdInput] = useState<string>(
    tutorialId ? String(tutorialId) : ""
  );

  const [openDelete, setOpenDelete] = useState(false);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(
    null
  );

  const [openDetail, setOpenDetail] = useState(false);
  const { detail } = useQuestionDetail(selectedQuestionId ?? "");

  const handleSetFilter = () => {
    const trimmed = tutorialIdInput.trim();

    if (trimmed === "") {
      onApplyFilter(undefined);
      return;
    }

    const parsed = Number(trimmed);
    if (Number.isNaN(parsed)) {
      return;
    }

    onApplyFilter(parsed);
  };

  const handleDetailQuestion = (id: string) => {
    setSelectedQuestionId(id);
    setOpenDetail(true);
  };

  const handleDeleteQuestion = (id: string) => {
    setSelectedQuestionId(id);
    setOpenDelete(true);
  };

  return (
    <div className="flex-1 outline-none relative flex flex-col gap-4 overflow-auto px-4 lg:px-6">
      <div className="flex items-center justify-end gap-4">
        <div className="flex items-center gap-2">
          <Label className="text-sm font-medium">Rows per page</Label>
          <Select
            value={String(limit)}
            onValueChange={(value) => onChangeLimit(Number(value))}
          >
            <SelectTrigger size="sm" className="w-20" id="rows-per-page">
              <SelectValue placeholder={limit} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="h-8 flex items-center gap-2">
              <Sliders className="h-4 w-4" />
              Filter
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" side="bottom" align="end">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="leading-none font-medium">Filter</h4>
                <p className="text-muted-foreground text-sm">
                  Apply one or more filters to refine the question results shown
                  in the table.
                </p>
              </div>
              <div className="grid gap-2">
                <div className="grid grid-cols-3 items-center gap-4">
                  <Label htmlFor="tutorialId">Tutorial</Label>
                  <Input
                    id="tutorialId"
                    className="col-span-2 h-8"
                    type="number"
                    value={tutorialIdInput}
                    onChange={(e) => setTutorialIdInput(e.target.value)}
                    placeholder="e.g. 35793"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  type="button"
                  onClick={() => {
                    setTutorialIdInput("");
                    onApplyFilter(undefined);
                  }}
                >
                  Clear
                </Button>
                <Button type="button" onClick={handleSetFilter}>
                  Set filter
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <QuestionsDataTable
        questions={questions?.data ?? null}
        loading={loading}
        limit={limit}
        onDetailQuestion={handleDetailQuestion}
        onDeleteQuestion={handleDeleteQuestion}
      />

      {questions && (
        <QuestionsTableFooter
          questions={questions}
          page={page}
          onChangePage={onChangePage}
        />
      )}

      {selectedQuestionId && (
        <>
          <QuestionDeleteDialog
            open={openDelete}
            onOpenChange={setOpenDelete}
            questionId={selectedQuestionId}
            onConfirmDelete={async (id) => {
              onQuestionDelete(id);
              setOpenDelete(false);
              setSelectedQuestionId(null);
            }}
          />

          <QuestionDetailDialog
            open={openDetail}
            onOpenChange={setOpenDetail}
            question={detail}
          />
        </>
      )}
    </div>
  );
};

export { QuestionsTable };
