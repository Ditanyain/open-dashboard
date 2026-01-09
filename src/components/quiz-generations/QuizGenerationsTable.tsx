import { useEffect, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { formatLocalDateTime } from "@/lib/utils";
import { GenerationStatusBadge } from "./GenerationStatusBadge";
import type { QuizGenerationsListData } from "@/features/quiz-generations/types";
import { QuizGenerationsTableFooter } from "./QuizGenerationsTableFooter";
import { Sliders } from "lucide-react";

const SkeletonCell = () => (
  <div className="h-4 m-2 w-full animate-pulse rounded-full bg-muted" />
);

export const QuizGenerationsTable = ({
  generations,
  loading,
  page,
  limit,
  tutorialId,
  onChangePage,
  onChangeLimit,
  onApplyFilter,
}: {
  generations: QuizGenerationsListData | null;
  loading: boolean;
  page: number;
  limit: number;
  tutorialId?: number;
  onChangePage: (newPage: number) => void;
  onChangeLimit: (limit: number) => void;
  onApplyFilter: (tutorialId?: number) => void;
}) => {
  const isLoading = loading || !generations;

  const [tutorialIdInput, setTutorialIdInput] = useState(
    tutorialId ? String(tutorialId) : ""
  );
  const [nowMs, setNowMs] = useState(() => Date.now());

  const handleSetFilter = () => {
    const trimmed = tutorialIdInput.trim();

    if (trimmed === "") {
      onApplyFilter(undefined);
      return;
    }

    const parsed = Number(trimmed);
    if (Number.isNaN(parsed)) return;

    onApplyFilter(parsed);
  };

  useEffect(() => {
    const t = setInterval(() => setNowMs(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex-1 outline-none relative flex flex-col gap-4 overflow-auto px-4 lg:px-6">
      <div className="flex items-center justify-end gap-4">
        <div className="flex items-center gap-2">
          <Label className="text-sm font-medium">Rows per page</Label>
          <Select
            value={String(limit)}
            onValueChange={(value) => onChangeLimit(Number(value))}
          >
            <SelectTrigger size="sm" className="w-20">
              <SelectValue placeholder={limit} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 20, 30, 40, 50].map((size) => (
                <SelectItem key={size} value={`${size}`}>
                  {size}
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
                  Apply filters to refine the generation results.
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
                    placeholder="e.g. 35428"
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

      <Card className="py-0 overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted">
              <TableRow>
                <TableHead className="pl-6">Generation ID</TableHead>
                <TableHead>Tutorial</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>Updated At</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading &&
                [...Array(limit)].map((_, i) => (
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
                  </TableRow>
                ))}

              {!isLoading &&
                generations?.data.map((gen) => {
                  const isTimeout =
                    gen.status === "PROCESSING" &&
                    gen.lockUntil &&
                    new Date(gen.lockUntil).getTime() < nowMs;
                  return (
                    <TableRow key={gen.id}>
                      <TableCell className="pl-6">{gen.id}</TableCell>
                      <TableCell>{gen.tutorialId}</TableCell>
                      <TableCell>
                        {gen.completedBatches} / {gen.totalBatches}
                      </TableCell>
                      <TableCell>
                        <GenerationStatusBadge
                          status={isTimeout ? "TIMEOUT" : gen.status}
                        />
                      </TableCell>
                      <TableCell>
                        {formatLocalDateTime(gen.createdAt)}
                      </TableCell>
                      <TableCell>
                        {formatLocalDateTime(gen.updatedAt)}
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {generations && (
        <QuizGenerationsTableFooter
          meta={generations.meta}
          page={page}
          onChangePage={onChangePage}
        />
      )}
    </div>
  );
};
