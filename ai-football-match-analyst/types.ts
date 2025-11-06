export interface PredictionSummaryData {
  winner: string;
  totalGoals: string;
  firstHalfGoals: string;
  bothTeamsToScore: string;
}

export interface AnalysisResult {
  summary: PredictionSummaryData;
  report: string;
  sources: string[];
}
