import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Administrator } from "@/features/administrators/types";
import { formatLocalDateTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Crown, ShieldCheck, Trash2 } from "lucide-react";
import { Badge } from "../ui/badge";

const SkeletonCell = () => (
  <div className="h-4 m-2 w-full animate-pulse rounded-full bg-muted" />
);

interface AdministratorsDataTableProps {
  administrators: Administrator[] | null;
  loading: boolean;
  limit: number;
  onDeleteClick: (id: string) => void;
}

const AdministratorsDataTable = ({
  administrators,
  loading,
  limit,
  onDeleteClick,
}: AdministratorsDataTableProps) => {
  const isLoading = loading || !administrators;

  return (
    <Card className="py-0 overflow-hidden">
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-muted sticky top-0 z-10">
            <TableRow>
              <TableHead className="pl-6">Administrator ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Created at</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading && (
              <>
                {Array.from({ length: limit }).map((_, i) => (
                  <TableRow key={`admin-skeleton-${i}`}>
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
              </>
            )}

            {!isLoading &&
              administrators?.map((admin) => (
                <TableRow key={admin.id}>
                  <TableCell className="pl-6">{admin.id}</TableCell>
                  <TableCell>{admin.name}</TableCell>
                  <TableCell>{admin.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {admin.role === "SUPERUSER" ? (
                        <>
                          <Crown /> Superuser
                        </>
                      ) : (
                        <>
                          <ShieldCheck /> Administrator
                        </>
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatLocalDateTime(admin.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    {admin.role !== "SUPERUSER" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDeleteClick(admin.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete administrator</span>
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}

            {!isLoading && administrators?.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-6 text-sm">
                  No administrators found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export { AdministratorsDataTable };
