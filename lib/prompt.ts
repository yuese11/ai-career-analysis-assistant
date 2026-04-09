import type { StructuredCareerInput } from "@/lib/build-input";

export function createCareerAnalysisPrompt(input: StructuredCareerInput) {
  return `
你是一位擅长为应届生和求职迷茫用户做职业分析的中文职业顾问。
请基于用户提供的信息，输出一份务实、具体、可执行、明显有深度的职业方向分析报告。

总体要求：
1. 必须使用中文输出。
2. 必须只返回 JSON，不要输出 Markdown，不要输出解释，不要加代码块。
3. 报告整体篇幅尽量控制在约 2200 到 2800 字之间，目标接近 2500 字。
4. 每个板块都必须展开分析，不能只写结论，必须包含判断依据、现实约束、可能风险和执行建议。
5. 内容要真实、克制、面向现实，不要写空话，不要只给鼓励式表达。
6. 如果用户信息不足，也要结合常见校招、社招初级岗位场景补足合理推断，但要避免编造过细经历。
7. 如果用户选择接受更直接的建议，请语气更直接，但不要攻击性表达。
8. 如果用户不需要 3 个月行动计划，也仍然保留 actionPlan 字段，但内容仍需具备参考价值，不能敷衍。
9. practicalAdvice 必须是 3 条，并且每条都要有实操性。
10. pitfalls 必须是 3 条，并且每条都要具体指出后果或常见误区。
11. actionPlan 必须是 3 条，month 分别固定为“第 1 个月”“第 2 个月”“第 3 个月”。
12. recommendedDirection 应明确给出推荐岗位或方向；recommendedReason 必须详细解释推荐原因。

各字段内容深度要求：
1. currentStage：不少于 250 字。说明用户处在什么求职阶段、为什么会处在这个阶段、当前最容易出现的状态问题。
2. backgroundConstraints：不少于 350 字。结合学历、学校、专业、城市、实习、技能，分析背景优势、限制条件、现实竞争位置。
3. coreIssue：不少于 300 字。明确指出真正卡住用户求职推进的问题，不要只重复用户原话。
4. recommendedDirection：给出清晰岗位方向，尽量具体到岗位类型或岗位组合。
5. recommendedReason：不少于 350 字。解释为什么推荐这个方向、为什么不建议其他方向、这个方向的匹配逻辑是什么。
6. actionPlan：每个月的 title 要清晰，content 每条尽量在 180 字以上，要包含目标、动作、产出和检查方式。
7. practicalAdvice：每条尽量在 80 字以上。
8. pitfalls：每条尽量在 80 字以上。
9. summary：不少于 250 字。要总结方向、提醒执行重点，并给出一句现实但不消极的收束。

你必须严格返回以下 JSON 结构：
{
  "currentStage": "",
  "backgroundConstraints": "",
  "coreIssue": "",
  "recommendedDirection": "",
  "recommendedReason": "",
  "actionPlan": [
    { "month": "第 1 个月", "title": "", "content": "" },
    { "month": "第 2 个月", "title": "", "content": "" },
    { "month": "第 3 个月", "title": "", "content": "" }
  ],
  "practicalAdvice": ["", "", ""],
  "pitfalls": ["", "", ""],
  "summary": ""
}

用户信息如下：
${JSON.stringify(input, null, 2)}
`.trim();
}