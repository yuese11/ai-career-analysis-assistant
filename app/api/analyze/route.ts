import { NextResponse } from "next/server";
import { buildStructuredInput } from "@/lib/build-input";
import { extractJsonFromText, normalizeAnalysisReport, validateAnalysisReport } from "@/lib/normalize";
import { requestModelJson } from "@/lib/openai";
import { createCareerAnalysisPrompt } from "@/lib/prompt";
import type { AnalyzeApiError, AnalyzeApiSuccess, CareerFormData } from "@/types";

function isValidFormData(body: unknown): body is CareerFormData {
  if (!body || typeof body !== "object") {
    return false;
  }

  const requiredKeys: Array<keyof CareerFormData> = [
    "education",
    "school",
    "major",
    "preferredCity",
    "internshipExperience",
    "internshipContent",
    "skills",
    "strengths",
    "weaknesses",
    "currentApplications",
    "biggestConfusion",
    "biggestConcern",
    "targetIndustryRole",
    "personalityStyle",
    "acceptDirectAdvice",
    "needActionPlan"
  ];

  return requiredKeys.every((key) => key in body);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as unknown;

    if (!isValidFormData(body)) {
      const invalidResponse: AnalyzeApiError = {
        success: false,
        error: "请求参数不完整，请返回表单页重新填写。"
      };

      return NextResponse.json(invalidResponse, { status: 400 });
    }

    const structuredInput = buildStructuredInput(body);
    const prompt = createCareerAnalysisPrompt(structuredInput);
    const rawText = await requestModelJson(prompt);
    const json = extractJsonFromText(rawText);
    const normalizedReport = normalizeAnalysisReport(json);
    const report = validateAnalysisReport(normalizedReport);

    const successResponse: AnalyzeApiSuccess = {
      success: true,
      data: report
    };

    return NextResponse.json(successResponse, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "服务端分析失败，请稍后重试。";
    const failureResponse: AnalyzeApiError = {
      success: false,
      error: message
    };

    return NextResponse.json(failureResponse, { status: 500 });
  }
}
