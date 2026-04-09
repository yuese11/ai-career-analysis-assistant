interface FeatureCardProps {
  title: string;
  description: string;
}

export function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <div className="rounded-[2.2rem] border border-white/80 bg-white/74 p-8 shadow-[0_26px_70px_rgba(15,23,42,0.07)] backdrop-blur-2xl">
      <div className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#8a8a8f]">Overview</div>
      <h3 className="mt-4 text-[1.52rem] font-semibold tracking-[-0.04em] text-[#1d1d1f]">{title}</h3>
      <p className="mt-4 max-w-[24rem] text-[15px] leading-8 tracking-[-0.01em] text-[#5a5f69]">{description}</p>
    </div>
  );
}