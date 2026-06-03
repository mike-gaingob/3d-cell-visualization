export default function ProcessCards({ cards }) {
  return (
    <section className="bg-[#0d1016] px-4 py-10 md:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Case study summary
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white md:text-3xl">
            What is happening here?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <article key={card.id} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{index + 1}</span>
                </div>
                <h3 className="text-sm font-semibold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{card.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
