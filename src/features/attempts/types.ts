export interface ApiResponse<T> {
  status: "success" | "fail";
  message: string;
  data: T;
}

export interface AttemptsSummary {
  totalAttempts: number;
  totalTodayAttempts: number;
  completedAttempts: number;
  completedAttemptsToday: number;
}

export interface AttemptsHistoryItem {
  date: string;
  newAttempts: number;
  submittedAttempts: number;
}

export interface AttemptsListItem {
  attemptId: string;
  userId: number;
  tutorialId: number;
  createdAt: string;
  submittedAt: string | null;
  totalQuestions: number;
  totalAnswered: number;
  correctAnswer: number;
}

export interface AttemptsListMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface AttemptsListData {
  data: AttemptsListItem[];
  meta: AttemptsListMeta;
}

export interface AttemptOption {
  optionId: string;
  option: string;
  reason: string;
  isCorrect: boolean;
  isSelected: boolean;
}

export type QuestionType = "SINGLE" | "MULTIPLE";

export interface AttemptQuestion {
  questionId: string;
  question: string;
  type: QuestionType;
  options: AttemptOption[];
}

export interface AttemptDetail {
  attemptId: string;
  userId: number;
  tutorialId: number;
  createdAt: string;
  submittedAt: string | null;
  summary: {
    totalQuestions: number;
    totalAnswered: number;
    correctAnswer: number;
  };
  questions: AttemptQuestion[];
}

export interface AttemptsFilter {
  tutorialId?: number | string;
  userId?: number | string;
  status?: string;
  page?: number;
  limit?: number;
}
