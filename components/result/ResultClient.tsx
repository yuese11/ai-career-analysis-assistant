"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ReportCard } from "@/components/result/ReportCard";
import { createFallbackReport } from "@/lib/fallback";
import { exportElementToPdf } from "@/lib/pdf";
import { reportToText } from "@/lib/report";
import { loadFormData } from "@/lib/storage";
import type { AnalyzeApiResponse, CareerAnalysisReport, CareerFormData } from "@/types";

export function ResultClient() {
  const router = useRouter();
  const [formData, setFormData] = useState<CareerFormData | null>(null);
  const [report, setReport] = useState<CareerAnalysisReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usedFallback, setUsedFallback] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const reportRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cachedFormData = loadFormData();

    if (!cachedFormData) {
      router.replace("/form");
      return;
    }

    const resolvedFormData = cachedFormData;

    setFormData(resolvedFormData);

    async function fetchReport() {
      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(resolvedFormData)
        });

        const payload = (await response.json()) as AnalyzeApiResponse;

        if (!response.ok || !payload.success) {
          throw new Error(payload.success ? "分析失败" : payload.error);
        }

        setReport(payload.data);
        setUsedFallback(false);
        setError("");
      } catch (requestError) {
        setReport(createFallbackReport(resolvedFormData));
        setUsedFallback(true);
        setError(requestError instanceof Error ? requestError.message : "接口暂时不可用，已展示兜底分析结果。");
      } finally {
        setLoading(false);
      }
    }

    fetchReport();
  }, [router]);

  const reportText = useMemo(() => (report ? reportToText(report) : ""), [report]);

  async function handleCopy() {
    if (!reportText) {
      return;
    }

    await navigator.clipboard.writeText(reportText);
    window.alert("完整报告已复制到剪贴板。");
  }

  async function handleDownloadPdf() {
    if (!reportRef.current || !report) {
      return;
    }

    try {
      setExportingPdf(true);
      await exportElementToPdf(reportRef.current, "AI职业分析报告.pdf");
    } catch {
      window.alert("PDF 导出失败，请稍后重试。");
    } finally {
      setExportingPdf(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-[32px] border border-white/80 bg-white/80 p-8 text-center shadow-card backdrop-blur">
        <p className="text-lg font-semibold text-ink">AI 正在生成你的职业分析报告...</p>
        <p className="mt-3 text-sm text-slate-600">通常需要几秒钟，请稍等。</p>
      </div>
    );
  }

  if (!report || !formData) {
    return (
      <div className="rounded-[32px] border border-white/80 bg-white/80 p-8 text-center shadow-card backdrop-blur">
        <p className="text-lg font-semibold text-ink">未找到可展示的分析结果</p>
        <div className="mt-6 flex justify-center gap-3">
          <ButtonLink href="/">回到首页</ButtonLink>
          <ButtonLink href="/form" variant="outline">
            重新填写
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div ref={reportRef} className="space-y-6">
      <div className="rounded-[32px] border border-white/80 bg-white/85 p-6 shadow-card backdrop-blur sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Analysis Report</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">你的 AI 职业分析结果</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              已基于你的背景、当前困惑和岗位偏好生成一份完整报告。
              {usedFallback ? " 当前展示的是系统兜底分析版本。" : " 当前展示的是模型生成结果。"}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton type="button" onClick={handleCopy}>
              复制完整报告
            </PrimaryButton>
            <PrimaryButton type="button" variant="outline" onClick={handleDownloadPdf} disabled={exportingPdf}>
              {exportingPdf ? "正在导出 PDF..." : "下载 PDF"}
            </PrimaryButton>
            <ButtonLink href="/form" variant="outline">
              重新填写
            </ButtonLink>
            <ButtonLink href="/" variant="ghost">
              回到首页
            </ButtonLink>
          </div>
        </div>

        {error ? (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            错误提示：{error}
          </div>
        ) : null}
      </div>

      <ReportCard title="1. 当前阶段判断">
        <p>{report.currentStage}</p>
      </ReportCard>

      <ReportCard title="2. 背景与约束分析">
        <p>{report.backgroundConstraints}</p>
      </ReportCard>

      <ReportCard title="3. 核心问题">
        <p>{report.coreIssue}</p>
      </ReportCard>

      <ReportCard title="4. 推荐方向">
        <p className="font-semibold text-brand-700">{report.recommendedDirection}</p>
        <p className="mt-3">{report.recommendedReason}</p>
      </ReportCard>

      <ReportCard title="5. 未来 3 个月行动路径">
        <div className="grid gap-4">
          {report.actionPlan.map((item) => (
            <div key={item.month} className="rounded-2xl bg-brand-50/70 p-4">
              <p className="text-sm font-semibold text-brand-700">{item.month}</p>
              <p className="mt-2 font-medium text-ink">{item.title}</p>
              <p className="mt-2">{item.content}</p>
            </div>
          ))}
        </div>
      </ReportCard>

      <ReportCard title="6. 现实建议">
        <ul className="space-y-3">
          {report.practicalAdvice.map((item, index) => (
            <li key={item} className="rounded-2xl bg-slate-50 px-4 py-3">
              {index + 1}. {item}
            </li>
          ))}
        </ul>
      </ReportCard>

      <ReportCard title="7. 避坑提醒">
        <ul className="space-y-3">
          {report.pitfalls.map((item, index) => (
            <li key={item} className="rounded-2xl bg-rose-50 px-4 py-3 text-rose-900">
              {index + 1}. {item}
            </li>
          ))}
        </ul>
      </ReportCard>

      <ReportCard title="8. 总结">
        <p>{report.summary}</p>
      </ReportCard>
    </div>
  );
}