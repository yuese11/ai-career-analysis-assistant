import type { CareerAnalysisReport } from "@/types";

export function reportToText(report: CareerAnalysisReport) {
  const actionPlan = report.actionPlan
    .map((item) => `${item.month}｜${item.title}\n${item.content}`)
    .join("\n\n");

  const practicalAdvice = report.practicalAdvice.map((item, index) => `${index + 1}. ${item}`).join("\n");
  const pitfalls = report.pitfalls.map((item, index) => `${index + 1}. ${item}`).join("\n");

  return [
    "AI 职业分析报告",
    "",
    "一、当前阶段判断",
    report.currentStage,
    "",
    "二、背景与约束分析",
    report.backgroundConstraints,
    "",
    "三、核心问题",
    report.coreIssue,
    "",
    "四、推荐方向",
    `${report.recommendedDirection}\n${report.recommendedReason}`,
    "",
    "五、未来 3 个月行动路径",
    actionPlan,
    "",
    "六、现实建议",
    practicalAdvice,
    "",
    "七、避坑提醒",
    pitfalls,
    "",
    "八、总结",
    report.summary
  ].join("\n");
}