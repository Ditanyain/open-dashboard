export type QuizGenerationStatus = "PROCESSING" | "DONE";

export interface QuizGenerationItem {
  id: string;
  tutorialId: number;
  completedBatches: number;
  totalBatches: number;
  status: QuizGenerationStatus;
  lockUntil: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuizGenerationsMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface QuizGenerationsListData {
  data: QuizGenerationItem[];
  meta: QuizGenerationsMeta;
}

export interface QuizGenerationsFilter {
  tutorialId?: number;
  page?: number;
  limit?: number;
}
