import { Card, CardContent } from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { CircleCheckBig, Info, Loader } from "lucide-react";

import type { AttemptsListItem } from "@/features/attempts/types";
import { formatLocalDateTime } from "@/lib/utils";

const SkeletonCell = () => (
  <div className="h-4 m-2 w-full animate-pulse rounded-full bg-muted" />
);

interface AttemptsDataTableProps {
  attempts: AttemptsListItem[] | null;
  loading: boolean;
  limit: number;
  onDetailAttempt: (attemptId: string) => void;
}

const AttemptsDataTable = ({
  attempts,
  loading,
  limit,
  onDetailAttempt,
}: AttemptsDataTableProps) => {
  return (
    <Card className="py-0 overflow-hidden">
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-muted sticky top-0 z-10">
            <TableRow>
              <TableHead className="pl-6">Attempt ID</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Tutorial</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created at</TableHead>
              <TableHead>Submitted at</TableHead>
              <TableHead>Summary</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading && (
              <>
                {[...Array(limit)].map((_, i) => (
                  <TableRow key={`attempt-skeleton-${i}`}>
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
                    <TableCell>
                      <SkeletonCell />
                    </TableCell>
                  </TableRow>
                ))}
              </>
            )}

            {!loading &&
              attempts?.map((attempt) => {
                const status = attempt.submittedAt
                  ? "Submitted"
                  : "In progress";

                return (
                  <TableRow key={attempt.attemptId}>
                    <TableCell className="pl-6">{attempt.attemptId}</TableCell>
                    <TableCell>{attempt.userId}</TableCell>
                    <TableCell>{attempt.tutorialId}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {attempt.submittedAt ? <CircleCheckBig /> : <Loader />}
                        {status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {formatLocalDateTime(attempt.createdAt)}
                    </TableCell>
                    <TableCell>
                      {attempt.submittedAt
                        ? formatLocalDateTime(attempt.submittedAt)
                        : "-"}
                    </TableCell>
                    <TableCell className="text-sm">
                      {attempt.totalAnswered}/{attempt.totalQuestions} answered,{" "}
                      <span className="font-medium">
                        {attempt.correctAnswer} correct
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => onDetailAttempt(attempt.attemptId)}
                      >
                        <Info className="h-4 w-4" />
                        <span className="sr-only">View details</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export { AttemptsDataTable };
