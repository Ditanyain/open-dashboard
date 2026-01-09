import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { CheckCircle, XCircle } from "lucide-react";

import type { QuestionDetail } from "@/features/quizzes/types";
import { formatLocalDateTime } from "@/lib/utils";
import { QuestionTypeBadge } from "./QuestionTypeBadge";

interface QuestionDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  question: QuestionDetail | null;
}

const QuestionDetailDialog = ({
  open,
  onOpenChange,
  question,
}: QuestionDetailDialogProps) => {
  if (!question) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Question Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Question</p>
            <p className="font-medium">{question.question}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Tutorial ID</p>
              <p className="font-medium">{question.tutorialId}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Type</p>

              <QuestionTypeBadge type={question.type} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Created at</p>
              <p className="font-medium">
                {formatLocalDateTime(question.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total attempts</p>
              <p className="font-medium">{question.totalAttempt}</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground font-medium">Options</p>
            <div className="space-y-3">
              {question.options.map((opt) => (
                <div
                  key={opt.optionId}
                  className={`rounded-lg border p-3 ${
                    opt.isCorrect
                      ? "border-green-600/40 bg-green-600/5"
                      : "border-red-600/20 bg-red-600/5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-medium">{opt.option}</span>
                    {opt.isCorrect ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600" />
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {opt.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export { QuestionDetailDialog };
