import type { CareerFormData } from "@/types";

export interface StructuredCareerInput {
  basicProfile: {
    education: string;
    school: string;
    major: string;
    preferredCity: string;
  };
  experience: {
    internshipExperience: string;
    internshipContent: string;
    skills: string;
  };
  selfAssessment: {
    strengths: string;
    weaknesses: string;
    personalityStyle: string;
  };
  jobSearchStatus: {
    currentApplications: string;
    biggestConfusion: string;
    biggestConcern: string;
    targetIndustryRole: string;
  };
  expectations: {
    acceptDirectAdvice: string;
    needActionPlan: string;
  };
}

export function buildStructuredInput(data: CareerFormData): StructuredCareerInput {
  return {
    basicProfile: {
      education: data.education.trim(),
      school: data.school.trim(),
      major: data.major.trim(),
      preferredCity: data.preferredCity.trim()
    },
    experience: {
      internshipExperience: data.internshipExperience,
      internshipContent: data.internshipContent.trim() || "暂无实习经历或未填写",
      skills: data.skills.trim()
    },
    selfAssessment: {
      strengths: data.strengths.trim(),
      weaknesses: data.weaknesses.trim(),
      personalityStyle: data.personalityStyle.trim()
    },
    jobSearchStatus: {
      currentApplications: data.currentApplications.trim(),
      biggestConfusion: data.biggestConfusion.trim(),
      biggestConcern: data.biggestConcern.trim(),
      targetIndustryRole: data.targetIndustryRole.trim()
    },
    expectations: {
      acceptDirectAdvice: data.acceptDirectAdvice,
      needActionPlan: data.needActionPlan
    }
  };
}
