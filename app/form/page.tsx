import Link from "next/link";
import { MultiStepCareerForm } from "@/components/form/MultiStepCareerForm";

export default function FormPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href="/" className="text-sm font-medium text-brand-700">
          返回首页
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">填写你的求职情况</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          共 4 步，尽量写得真实一些。信息越具体，AI 给出的建议通常越有帮助。
        </p>
      </div>

      <MultiStepCareerForm />
    </main>
  );
}
