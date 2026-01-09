import React from "react";
import { useQuizzes } from "@/features/quizzes/hooks";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DashboardCardSkeleton } from "./DashboardCardSkeleton";

const QuizSummarySection: React.FC = () => {
  const { summary: quizzesSumary } = useQuizzes();
  const isQuizSummaryLoading = !quizzesSumary;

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
      {isQuizSummaryLoading ? (
        <>
          <DashboardCardSkeleton />
          <DashboardCardSkeleton />
        </>
      ) : (
        <>
          <Card className="flex-1 min-w-[280px] @container/card">
            <CardHeader>
              <CardDescription>Total Questions</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {quizzesSumary!.totalQuestions}
              </CardTitle>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Number of active questions across all tutorials
              </div>
            </CardFooter>
          </Card>

          <Card className="flex-1 min-w-[280px] @container/card">
            <CardHeader>
              <CardDescription>Total Tutorials</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {quizzesSumary!.totalTutorials}
              </CardTitle>
            </CardHeader>
            <CardFooter className="flex-col items-start text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Modules that contain verified question sets
              </div>
            </CardFooter>
          </Card>
        </>
      )}
    </section>
  );
};

export { QuizSummarySection };
