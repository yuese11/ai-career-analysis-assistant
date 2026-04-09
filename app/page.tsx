import { FeatureCard } from "@/components/home/FeatureCard";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1280px] px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
      <section className="grid min-h-[calc(100vh-3rem)] items-center gap-6 lg:grid-cols-[1.16fr_0.84fr] lg:gap-8">
        <div className="relative overflow-hidden rounded-[2.75rem] border border-white/85 bg-white/72 p-8 shadow-[0_36px_100px_rgba(15,23,42,0.08)] backdrop-blur-2xl sm:p-12 lg:min-h-[720px] lg:p-14">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
          <div className="absolute -left-16 top-10 h-40 w-40 rounded-full bg-[rgba(255,255,255,0.72)] blur-3xl" />
          <div className="absolute -right-10 bottom-8 h-44 w-44 rounded-full bg-[rgba(233,240,255,0.72)] blur-3xl" />

          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="inline-flex rounded-full border border-black/5 bg-white/82 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.32em] text-[#7b7b80] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                AI CAREER ANALYSIS
              </div>

              <h1 className="mt-8 max-w-[7.6em] text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.085em] text-[#111114] sm:text-[4.5rem] lg:text-[5.35rem]">
                不知道该投什么岗位？
                <br />
                先用 AI 帮你缩小方向
              </h1>

              <p className="mt-8 max-w-[34rem] text-[1.08rem] leading-[2] tracking-[-0.015em] text-[#545861] sm:text-[1.12rem]">
                面向应届生和求职迷茫用户的轻量职业分析工具。只要填写 4 步表单，我们会结合你的背景、能力、困惑和偏好，生成一份完整的职业方向分析报告，帮助你更快收敛岗位选择。
              </p>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-4">
              <ButtonLink href="/form">开始分析</ButtonLink>
              <div className="text-[15px] tracking-[-0.01em] text-[#7a7d85]">4 步完成，几分钟获得完整分析报告</div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:gap-6">
          <FeatureCard
            title="产品介绍"
            description="通过结构化表单采集核心信息，由服务端安全调用大模型生成职业分析结果，避免前端暴露 API Key。"
          />
          <FeatureCard
            title="适合人群"
            description="适合正在找第一份工作、投递方向太散、对自己优势不清楚，或者想要一份更现实行动建议的应届生和转型用户。"
          />
          <FeatureCard
            title="输出内容"
            description="报告包含当前阶段判断、背景与约束分析、核心问题、推荐方向、3 个月行动路径、现实建议、避坑提醒和总结。"
          />
        </div>
      </section>
    </main>
  );
}