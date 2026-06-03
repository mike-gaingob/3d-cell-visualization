import { ArrowRight, ThermometerSun } from 'lucide-react';

export default function LandingPage({ onStart }) {
  return (
    <main className="min-h-screen bg-[#090b10] text-slate-100 antialiased">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 md:px-8">
        <header className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
              <ThermometerSun className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                Biology 3D Model
              </p>
              <p className="text-sm text-slate-400">Human body response to extreme heat</p>
            </div>
          </div>
          <span className="hidden text-xs text-slate-500 md:block">Namibia heatwave case study</span>
        </header>

        <div className="grid flex-1 items-center gap-10 py-10 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-orange-200">
              Cells {'->'} Tissues {'->'} Organs
            </p>
            <p className="mb-3 text-sm font-semibold text-cyan-200">
              A Project By Rasheeda Z nasas
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-white md:text-6xl">
              How the body responds when heat becomes stress.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              A focused 3D visualization showing sweating, vasodilation, ATP use, heat shock proteins,
              and homeostasis in one clean presentation flow.
            </p>
            <button
              type="button"
              onClick={onStart}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100 active:scale-[0.98]"
            >
              Start Visualization
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
            <div className="grid gap-3">
              {[
                ['01', 'Organ cooling', 'Sweat evaporates and blood moves heat to the skin.'],
                ['02', 'Tissue transport', 'Blood vessels widen while skin, muscle, and fat exchange heat.'],
                ['03', 'Cell protection', 'ATP demand rises and heat shock proteins protect cell structures.'],
              ].map(([number, title, text]) => (
                <div key={number} className="grid grid-cols-[42px_1fr] gap-3 rounded-lg bg-black/25 p-3">
                  <span className="text-sm font-semibold text-cyan-200">{number}</span>
                  <div>
                    <h2 className="text-sm font-semibold text-white">{title}</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
