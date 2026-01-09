import { Card, CardContent } from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { formatLocalDateTime } from "@/lib/utils";
import { QuestionTypeBadge } from "./QuestionTypeBadge";
import { QuestionAction } from "./QuestionAction";

import type { QuestionListItem } from "@/features/quizzes/types";

const SkeletonCell = () => (
  <div className="h-4 m-2 w-full animate-pulse rounded-full bg-muted" />
);

const QuestionsDataTable = ({
  questions,
  loading,
  limit,
  onDetailQuestion,
  onDeleteQuestion,
}: {
  questions: QuestionListItem[] | null;
  loading: boolean;
  limit: number;
  onDetailQuestion: (questionId: string) => void;
  onDeleteQuestion: (questionId: string) => void;
}) => {
  const isLoading = loading || !questions;

  return (
    <Card className="py-0 overflow-hidden">
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="pl-6">Question ID</TableHead>
              <TableHead>Tutorial</TableHead>
              <TableHead>Question</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Attempts</TableHead>
              <TableHead>Created at</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading && (
              <>
                {[...Array(limit)].map((_, i) => (
                  <TableRow key={`skeleton-${i}`}>
                    <TableCell className="pl-6">
                      <SkeletonCell />
                    </TableCell>
                    <TableCell>
                      <SkeletonCell />
                    </TableCell>
                    <TableCell>
                      <SkeletonCell />
                    </TableCell>
                    <TableCell>
                      <SkeletonCell />
                    </TableCell>
                    <TableCell>
                      <SkeletonCell />
                    </TableCell>
                    <TableCell>
                      <SkeletonCell />
                    </TableCell>
                    <TableCell>
                      <SkeletonCell />
                    </TableCell>
                  </TableRow>
                ))}
              </>
            )}

            {!isLoading &&
              questions?.map((question) => (
                <TableRow key={question.questionId}>
                  <TableCell className="pl-6">{question.questionId}</TableCell>
                  <TableCell>{question.tutorialId}</TableCell>
                  <TableCell className="max-w-[400px] truncate">
                    {question.question}
                  </TableCell>
                  <TableCell>
                    <QuestionTypeBadge type={question.type} />
                  </TableCell>
                  <TableCell>{question.totalAttempt}</TableCell>
                  <TableCell>
                    {formatLocalDateTime(question.createdAt)}
                  </TableCell>
                  <TableCell>
                    <QuestionAction
                      questionId={question.questionId}
                      onDetail={onDetailQuestion}
                      onDelete={onDeleteQuestion}
                    />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export { QuestionsDataTable };
