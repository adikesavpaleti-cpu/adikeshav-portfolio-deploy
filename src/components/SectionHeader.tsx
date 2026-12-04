interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-sm text-[#F2B705] tabular-nums" aria-hidden="true">
          {index}
        </span>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-zinc-400">{description}</p>
      ) : null}
    </div>
  );
}
