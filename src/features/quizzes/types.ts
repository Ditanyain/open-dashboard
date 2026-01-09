export interface QuizzesSummary {
  totalQuestions: number;
  totalTutorials: number;
}

export interface QuestionListItem {
  questionId: string;
  tutorialId: number;
  question: string;
  type: "SINGLE" | "MULTIPLE" | "BOOLEAN";
  createdAt: string;
  totalAttempt: number;
}

export interface QuestionListResponse {
  data: QuestionListItem[];
  meta: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
  };
}

export interface QuestionOption {
  optionId: string;
  option: string;
  reason: string;
  isCorrect: boolean;
}

export interface QuestionDetail {
  questionId: string;
  tutorialId: number;
  question: string;
  type: "SINGLE" | "MULTIPLE" | "BOOLEAN";
  createdAt: string;
  totalAttempt: number;
  options: QuestionOption[];
}
