import Flower from "./Flower";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionTitleProps) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className="eyebrow justify-center md:justify-start">
          <Flower className="h-4 w-4" color="#DE5A4C" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-3xl md:text-4xl font-bold text-ink">{title}</h2>
      <div className={`mt-4 h-1.5 w-20 rounded-full bg-sun ${centered ? "mx-auto" : ""}`} />
      {description && (
        <p className={`mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
