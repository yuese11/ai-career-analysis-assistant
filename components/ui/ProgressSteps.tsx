import { STEP_TITLES } from "@/lib/constants";

interface ProgressStepsProps {
  currentStep: number;
}

export function ProgressSteps({ currentStep }: ProgressStepsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-4">
      {STEP_TITLES.map((title, index) => {
        const step = index + 1;
        const active = step === currentStep;
        const completed = step < currentStep;

        return (
          <div
            key={title}
            className={`rounded-2xl border px-4 py-3 transition ${
              active
                ? "border-brand-600 bg-brand-50"
                : completed
                  ? "border-brand-200 bg-white"
                  : "border-slate-200 bg-white/60"
            }`}
          >
            <div className="text-xs font-semibold text-slate-500">STEP {step}</div>
            <div className={`mt-1 text-sm font-semibold ${active ? "text-brand-700" : "text-ink"}`}>{title}</div>
          </div>
        );
      })}
    </div>
  );
}
