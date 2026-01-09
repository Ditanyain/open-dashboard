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

import { AttemptsDataTable } from "./AttemptsDataTable";
import { AttemptsTableFooter } from "./AttemptsTableFooter";
import { AttemptDetailDialog } from "./AttemptDetailDialog";

import type {
  AttemptsFilter,
  AttemptsListData,
} from "@/features/attempts/types";
import { useAttemptDetail } from "@/features/attempts/hooks";

interface AttemptsTableProps {
  attempts: AttemptsListData | null;
  loading: boolean;
  page: number;
  limit: number;
  filters: AttemptsFilter;
  onChangePage: (page: number) => void;
  onChangeLimit: (limit: number) => void;
  onChangeFilters: (filters: AttemptsFilter) => void;
}

const AttemptsTable = ({
  attempts,
  loading,
  page,
  limit,
  filters,
  onChangePage,
  onChangeLimit,
  onChangeFilters,
}: AttemptsTableProps) => {
  const [tutorialIdInput, setTutorialIdInput] = useState(
    filters.tutorialId?.toString() ?? ""
  );
  const [userIdInput, setUserIdInput] = useState(
    filters.userId?.toString() ?? ""
  );
  const [statusInput, setStatusInput] = useState(filters.status ?? "");

  const [selectedAttemptId, setSelectedAttemptId] = useState<
    string | undefined
  >(undefined);
  const [openDetail, setOpenDetail] = useState(false);

  const {
    data: detail,
    loading: detailLoading,
    error,
  } = useAttemptDetail(selectedAttemptId);

  const handleApplyFilter = () => {
    const next: AttemptsFilter = {
      ...filters,
      tutorialId: tutorialIdInput || undefined,
      userId: userIdInput || undefined,
      status: statusInput || undefined,
      page: 1,
      limit,
    };
    onChangeFilters(next);
    onChangePage(1);
  };

  const handleClearFilter = () => {
    setTutorialIdInput("");
    setUserIdInput("");
    setStatusInput("");
    onChangeFilters({ page: 1, limit });
    onChangePage(1);
  };

  const handleDetailAttempt = (attemptId: string) => {
    setSelectedAttemptId(attemptId);
    setOpenDetail(true);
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
            <SelectTrigger size="sm" className="w-20">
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
          <PopoverContent className="w-96" side="bottom" align="end">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="leading-none font-medium">Filter attempts</h4>
                <p className="text-muted-foreground text-sm">
                  Apply one or more filters to refine the attempts shown in the
                  table.
                </p>
              </div>

              <div className="grid gap-3 text-sm">
                <div className="grid grid-cols-3 items-center gap-4">
                  <Label htmlFor="tutorialId">Tutorial ID</Label>
                  <Input
                    id="tutorialId"
                    className="col-span-2 h-8"
                    value={tutorialIdInput}
                    onChange={(e) => setTutorialIdInput(e.target.value)}
                    placeholder="e.g. 35793"
                  />
                </div>

                <div className="grid grid-cols-3 items-center gap-4">
                  <Label htmlFor="userId">User ID</Label>
                  <Input
                    id="userId"
                    className="col-span-2 h-8"
                    value={userIdInput}
                    onChange={(e) => setUserIdInput(e.target.value)}
                    placeholder="e.g. 123"
                  />
                </div>

                <div className="grid grid-cols-3 items-center gap-4">
                  <Label>Status</Label>
                  <Select
                    value={statusInput}
                    onValueChange={(value) => setStatusInput(value)}
                  >
                    <SelectTrigger className="col-span-2 h-8">
                      <SelectValue placeholder="Any status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="submitted">Submitted</SelectItem>
                      <SelectItem value="unsubmitted">In progress</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  type="button"
                  onClick={handleClearFilter}
                >
                  Clear
                </Button>
                <Button type="button" onClick={handleApplyFilter}>
                  Set filter
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <AttemptsDataTable
        attempts={attempts?.data ?? null}
        loading={loading}
        limit={limit}
        onDetailAttempt={handleDetailAttempt}
      />

      {attempts && (
        <AttemptsTableFooter
          attempts={attempts}
          page={page}
          onChangePage={onChangePage}
        />
      )}

      <AttemptDetailDialog
        open={openDetail}
        onOpenChange={setOpenDetail}
        data={detail}
        loading={detailLoading}
        error={error}
      />
    </div>
  );
};

export { AttemptsTable };
