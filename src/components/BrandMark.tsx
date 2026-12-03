export default function BrandMark({
  size = "md",
  variant = "light",
}: {
  size?: "sm" | "md";
  variant?: "light" | "dark";
}) {
  const textSize = size === "sm" ? "text-[20px]" : "text-[24px]";
  const markBox = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const isDark = variant === "dark";

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <span
        aria-hidden="true"
        className={`inline-block shrink-0 ${markBox} ${
          isDark ? "bg-paper" : "bg-green-deep"
        }`}
        style={{
          WebkitMaskImage: "url(/images/footer-mark.png)",
          maskImage: "url(/images/footer-mark.png)",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "145%",
          maskSize: "145%",
        }}
      />
      <span
        className={`font-display font-bold tracking-tight leading-none ${textSize} ${
          isDark ? "text-paper" : "text-green-deep"
        }`}
      >
        Khijani{" "}
        <span
          className={`font-semibold italic ${
            isDark ? "text-gold" : "text-gold-ink"
          }`}
        >
          Africa
        </span>
      </span>
    </span>
  );
}
