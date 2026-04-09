import type { CareerFormData } from "@/types";

export const STORAGE_KEY = "ai-career-analysis-form";

export const INITIAL_FORM_DATA: CareerFormData = {
  education: "",
  school: "",
  major: "",
  preferredCity: "",
  internshipExperience: "没有",
  internshipContent: "",
  skills: "",
  strengths: "",
  weaknesses: "",
  currentApplications: "",
  biggestConfusion: "",
  biggestConcern: "",
  targetIndustryRole: "",
  personalityStyle: "",
  acceptDirectAdvice: "接受",
  needActionPlan: "需要"
};

export const STEP_TITLES = [
  "基础背景",
  "经历与能力",
  "求职困惑",
  "偏好与输出"
];
