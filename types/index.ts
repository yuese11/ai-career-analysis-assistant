export type InternshipExperience = "有" | "没有";
export type DirectAdvicePreference = "接受" | "希望委婉一些";
export type ActionPlanPreference = "需要" | "暂时不需要";

export interface CareerFormData {
  education: string;
  school: string;
  major: string;
  preferredCity: string;
  internshipExperience: InternshipExperience;
  internshipContent: string;
  skills: string;
  strengths: string;
  weaknesses: string;
  currentApplications: string;
  biggestConfusion: string;
  biggestConcern: string;
  targetIndustryRole: string;
  personalityStyle: string;
  acceptDirectAdvice: DirectAdvicePreference;
  needActionPlan: ActionPlanPreference;
}

export interface ActionPlanItem {
  month: string;
  title: string;
  content: string;
}

export interface CareerAnalysisReport {
  currentStage: string;
  backgroundConstraints: string;
  coreIssue: string;
  recommendedDirection: string;
  recommendedReason: string;
  actionPlan: ActionPlanItem[];
  practicalAdvice: string[];
  pitfalls: string[];
  summary: string;
}

export interface AnalyzeApiSuccess {
  success: true;
  data: CareerAnalysisReport;
}

export interface AnalyzeApiError {
  success: false;
  error: string;
}

export type AnalyzeApiResponse = AnalyzeApiSuccess | AnalyzeApiError;
