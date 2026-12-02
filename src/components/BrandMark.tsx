export default function BrandMark({ size = "md" }: { size?: "sm" | "md" }) {
  const textSize = size === "sm" ? "text-[20px]" : "text-[24px]";
  const barHeight = size === "sm" ? "h-6" : "h-7";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span className={`inline-flex flex-col ${barHeight} w-[4px] overflow-hidden shrink-0`} aria-hidden="true">
        <span className="w-full h-[55%] bg-green" />
        <span className="w-full h-[25%] bg-gold" />
        <span className="w-full h-[20%] bg-terra" />
      </span>
      <span className={`font-display font-bold tracking-tight leading-none ${textSize} text-green-deep`}>
        Khijani <span className="font-semibold italic text-gold-ink">Africa</span>
      </span>
    </span>
  );
}
