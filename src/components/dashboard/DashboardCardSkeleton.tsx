import { Card, CardFooter, CardHeader } from "@/components/ui/card";

const DashboardCardSkeleton = () => {
  return (
    <Card className="flex-1 min-w-[280px] @container/card animate-pulse">
      <CardHeader>
        <div className="h-4 w-32 bg-muted rounded" />
        <div className="h-7 w-20 bg-muted rounded mt-2" />
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="h-4 w-40 bg-muted rounded" />
      </CardFooter>
    </Card>
  );
};

export { DashboardCardSkeleton };
