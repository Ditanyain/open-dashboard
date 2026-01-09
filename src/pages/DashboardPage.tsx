import React from "react";
import { AppHeader } from "@/components/commons/AppHeader";
import { QuizSummarySection } from "@/components/dashboard/QuizSummarySection";
import { AttemptSummarySection } from "@/components/dashboard/AttemptsSummarySection";
import { AttemptsHistoryChart } from "@/components/dashboard/AttemptsHistoryChart";

const DashboardPage: React.FC = () => {
  return (
    <>
      <AppHeader pageName="Dashboard" />

      <div className="py-6 px-4 lg:px-6 space-y-4 lg:space-y-6">
        <QuizSummarySection />
        <AttemptSummarySection />
        <AttemptsHistoryChart />
      </div>
    </>
  );
};

export default DashboardPage;
