export function Craft() {
  return (
    <section className="section-gap relative overflow-hidden border-y border-line bg-porcelain">
      <div
        aria-hidden
        className="precious-glow-breathe pointer-events-none absolute -left-24 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-petal/25 blur-3xl"
      />
      <div
        aria-hidden
        className="precious-glow-breathe pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-leaf/10 blur-3xl"
        style={{ animationDelay: "2.5s" }}
      />
      <div className="site-shell relative grid items-end gap-16 md:grid-cols-[1.15fr_0.85fr] md:gap-24">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-leaf">
            The standard
          </p>
          <h2 className="font-display mt-5 max-w-2xl text-4xl leading-[1.02] tracking-[-0.035em] text-ink md:text-6xl">
            Arranged like a private atelier.
            <span className="block text-ink-soft">
              Delivered like a modern service.
            </span>
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-ink-soft md:text-lg">
          Every stem is selected for presence and longevity. We compose for the
          room it will enter—so the first impression feels intentional, calm,
          and unmistakably elevated.
        </p>
      </div>
    </section>
  );
}
