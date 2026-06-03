import { MousePointerClick } from 'lucide-react';

function MiniMetric({ label, value }) {
  return (
    <div className="rounded-lg bg-white/[0.06] p-3">
      <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className="mt-1 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}

export default function MetricsOverlay({ activeHotspot, activeLayer, heatLevel, temperature }) {
  const stressLabel = heatLevel > 0.72 ? 'High' : heatLevel > 0.42 ? 'Moderate' : 'Early';

  return (
    <aside className="pointer-events-auto self-end rounded-lg border border-white/10 bg-black/45 p-4 shadow-2xl backdrop-blur-xl md:self-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
        Explanation
      </p>
      <h2 className="mt-2 text-xl font-semibold text-white">{activeLayer.takeaway}</h2>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <MiniMetric label="Temperature" value={`${temperature.toFixed(1)} C`} />
        <MiniMetric label="Stress level" value={stressLabel} />
      </div>

      <div className="mt-5 rounded-lg border border-white/10 bg-slate-950/50 p-3">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white">
          <MousePointerClick className="h-4 w-4 text-cyan-300" />
          Clickable marker
        </div>
        <h3 className="text-base font-semibold text-white">{activeHotspot.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{activeHotspot.copy}</p>
      </div>

      <p className="mt-4 text-xs leading-5 text-slate-500">
        Drag to rotate, scroll to zoom, and use the three layer buttons to move from body scale to cell scale.
      </p>
    </aside>
  );
}
