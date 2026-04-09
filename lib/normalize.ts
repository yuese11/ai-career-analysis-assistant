import type { ActionPlanItem, CareerAnalysisReport } from "@/types";

function safeString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function tryParse(value: string) {
  try {
    return JSON.parse(value) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function normalizeActionPlan(items: unknown): ActionPlanItem[] {
  const defaultMonths = ["第 1 个月", "第 2 个月", "第 3 个月"];
  const list = Array.isArray(items) ? items : [];

  return defaultMonths.map((month, index) => {
    const item = list[index] as Partial<ActionPlanItem> | undefined;

    return {
      month,
      title: safeString(item?.title) || `第 ${index + 1} 个月重点`,
      content: safeString(item?.content) || "建议围绕目标岗位补足能力、优化投递材料并持续复盘。"
    };
  });
}

function normalizeStringArray(items: unknown, fallback: string[]) {
  if (!Array.isArray(items)) {
    return fallback;
  }

  const result = items.map(safeString).filter(Boolean).slice(0, 3);

  while (result.length < 3) {
    result.push(fallback[result.length]);
  }

  return result;
}

export function extractJsonFromText(text: string) {
  const trimmed = text.trim();

  if (!trimmed) {
    throw new Error("模型返回内容为空");
  }

  const directParse = tryParse(trimmed);

  if (directParse) {
    return directParse;
  }

  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");

  if (start === -1 || end === -1 || start >= end) {
    throw new Error("未能从模型返回中提取 JSON");
  }

  const snippet = trimmed.slice(start, end + 1);
  const parsed = tryParse(snippet);

  if (!parsed) {
    throw new Error("模型返回的 JSON 无法解析");
  }

  return parsed;
}

export function normalizeAnalysisReport(raw: Record<string, unknown>): CareerAnalysisReport {
  return {
    currentStage: safeString(raw.currentStage),
    backgroundConstraints: safeString(raw.backgroundConstraints),
    coreIssue: safeString(raw.coreIssue),
    recommendedDirection: safeString(raw.recommendedDirection),
    recommendedReason: safeString(raw.recommendedReason),
    actionPlan: normalizeActionPlan(raw.actionPlan),
    practicalAdvice: normalizeStringArray(raw.practicalAdvice, [
      "先明确主投方向，再调整简历内容。",
      "优先补一个和岗位强相关的项目或案例。",
      "每周复盘投递和面试反馈，持续迭代。"
    ]),
    pitfalls: normalizeStringArray(raw.pitfalls, [
      "不要同时投太多跨度过大的岗位。",
      "不要只堆技能，不展示成果。",
      "不要用情绪驱动投递节奏。"
    ]),
    summary: safeString(raw.summary)
  };
}

export function validateAnalysisReport(report: CareerAnalysisReport) {
  const requiredTextFields = [
    report.currentStage,
    report.backgroundConstraints,
    report.coreIssue,
    report.recommendedDirection,
    report.recommendedReason,
    report.summary
  ];

  if (requiredTextFields.some((item) => !item)) {
    throw new Error("报告缺少必填文本字段");
  }

  if (report.actionPlan.length !== 3) {
    throw new Error("actionPlan 数量不正确");
  }

  if (report.practicalAdvice.length !== 3) {
    throw new Error("practicalAdvice 数量不正确");
  }

  if (report.pitfalls.length !== 3) {
    throw new Error("pitfalls 数量不正确");
  }

  return report;
}
