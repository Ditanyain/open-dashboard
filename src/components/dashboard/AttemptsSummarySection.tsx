import React from "react";
import { useAttemptsSummary } from "@/features/attempts/hooks";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DashboardCardSkeleton } from "./DashboardCardSkeleton";

const AttemptSummarySection: React.FC = () => {
  const { data: attemptsSumary } = useAttemptsSummary();
  const isAttemptSummaryLoading = !attemptsSumary;

  return (
    <section
      className="
        flex flex-wrap gap-4
        *:data-[slot=card]:bg-gradient-to-t
        *:data-[slot=card]:from-primary/5
        *:data-[slot=card]:to-card
        dark:*:data-[slot=card]:bg-card
        *:data-[slot=card]:shadow-xs
      "
    >
      {isAttemptSummaryLoading ? (
        <>
          <DashboardCardSkeleton />
          <DashboardCardSkeleton />
          <DashboardCardSkeleton />
          <DashboardCardSkeleton />
        </>
      ) : (
        <>
          <Card className="flex-1 min-w-[280px] @container/card">
            <CardHeader>
              <CardDescription>Total Attempts</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {attemptsSumary!.totalAttempts}
              </CardTitle>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Total quiz attempts performed by all users
              </div>
            </CardFooter>
          </Card>

          <Card className="flex-1 min-w-[280px] @container/card">
            <CardHeader>
              <CardDescription>Completed Attempts</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {attemptsSumary!.completedAttempts}
              </CardTitle>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Attempts successfully completed by users
              </div>
            </CardFooter>
          </Card>

          <Card className="flex-1 min-w-[280px] @container/card">
            <CardHeader>
              <CardDescription>Today Attempts</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {attemptsSumary!.totalTodayAttempts}
              </CardTitle>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Attempts created in the last 24 hours
              </div>
            </CardFooter>
          </Card>

          <Card className="flex-1 min-w-[280px] @container/card">
            <CardHeader>
              <CardDescription>Today Completed Attempts</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {attemptsSumary!.completedAttemptsToday}
              </CardTitle>
            </CardHeader>
            <CardFooter className="flex-col items-start text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Successfully completed attempts today
              </div>
            </CardFooter>
          </Card>
        </>
      )}
    </section>
  );
};

export { AttemptSummarySection };
