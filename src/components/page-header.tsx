export function PageHeader({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="hero-wash border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <p className="text-xs font-semibold tracking-[0.18em] text-[#e65c4f] uppercase">
          {kicker}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.08] text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-pretty text-muted-foreground">
          {lede}
        </p>
      </div>
    </header>
  );
}
