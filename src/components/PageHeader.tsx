import Flower from "./Flower";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="pt-12 pb-10 md:pt-16 md:pb-12 text-center">
      {eyebrow && (
        <p className="eyebrow justify-center">
          <Flower className="h-4 w-4" color="#DE5A4C" />
          {eyebrow}
        </p>
      )}
      <h1 className="mt-3 text-4xl md:text-5xl font-bold text-ink">{title}</h1>
      <div className="mt-4 flex items-center justify-center gap-3">
        <span className="h-1.5 w-16 rounded-full bg-sun" />
        <Flower className="h-5 w-5" color="#4E7D5C" />
        <span className="h-1.5 w-16 rounded-full bg-sun" />
      </div>
      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-ink-soft">
          {description}
        </p>
      )}
    </header>
  );
}
