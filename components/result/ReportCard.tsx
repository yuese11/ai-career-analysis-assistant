import type { ReactNode } from "react";

interface ReportCardProps {
  title: string;
  children: ReactNode;
}

export function ReportCard({ title, children }: ReportCardProps) {
  return (
    <section className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-card backdrop-blur">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <div className="mt-4 text-sm leading-7 text-slate-700">{children}</div>
    </section>
  );
}
