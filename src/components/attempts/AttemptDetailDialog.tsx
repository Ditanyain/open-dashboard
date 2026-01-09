import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { formatLocalDateTime } from "@/lib/utils";

import type { AttemptDetail } from "@/features/attempts/types";

interface AttemptDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: AttemptDetail | null;
  loading: boolean;
  error: string | null;
}

const AttemptDetailDialog = ({
  open,
  onOpenChange,
  data,
  loading,
  error,
}: AttemptDetailDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Attempt Details</DialogTitle>
        </DialogHeader>

        {loading && (
          <p className="text-sm text-muted-foreground">Loading attempt...</p>
        )}

        {error && !loading && (
          <p className="text-sm text-red-600">Error: {error}</p>
        )}

        {!loading && !error && data && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Attempt ID</p>
                <p className="font-mono text-xs">{data.attemptId}</p>
              </div>
              <div>
                <p className="text-muted-foreground">User ID</p>
                <p className="font-medium">{data.userId}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Tutorial ID</p>
                <p className="font-medium">{data.tutorialId}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Created At</p>
                <p className="font-medium">
                  {formatLocalDateTime(data.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Submitted At</p>
                <p className="font-medium">
                  {data.submittedAt
                    ? formatLocalDateTime(data.submittedAt)
                    : "-"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Summary</p>
                <p className="font-medium">
                  {data.summary.totalAnswered}/{data.summary.totalQuestions}{" "}
                  answered, {data.summary.correctAnswer} correct
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground font-medium">
                Questions
              </p>
              <div className="space-y-3 max-h-72 overflow-auto pr-1">
                {data.questions.map((q) => (
                  <div
                    key={q.questionId}
                    className="rounded-md border p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-sm">{q.question}</p>
                      <Badge variant="outline">{q.type}</Badge>
                    </div>
                    <div className="space-y-1 text-xs">
                      {q.options.map((opt) => (
                        <div
                          key={opt.optionId}
                          className={`flex items-start justify-between gap-2 rounded px-2 py-1 ${
                            opt.isSelected ? "bg-muted" : "bg-background"
                          }`}
                        >
                          <div>
                            <p className="font-medium">
                              {opt.option}
                              {opt.isCorrect && (
                                <span className="text-green-600 ml-1">✓</span>
                              )}
                            </p>
                            <p className="text-muted-foreground">
                              {opt.reason}
                            </p>
                          </div>
                          {opt.isSelected && (
                            <span className="text-xs text-primary">
                              Selected
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export { AttemptDetailDialog };
