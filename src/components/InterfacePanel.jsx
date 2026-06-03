import { Thermometer } from 'lucide-react';

export default function InterfacePanel({
  activeLayer,
  heatLevel,
  layer,
  layers,
  onLayerChange,
  onTemperatureChange,
  temperature,
}) {
  return (
    <aside className="pointer-events-auto self-end rounded-lg border border-white/10 bg-black/45 p-4 shadow-2xl backdrop-blur-xl md:self-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
        Focus layer
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {layers.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onLayerChange(item.id)}
              className={`rounded-lg border p-3 text-left transition ${
                layer === item.id
                  ? 'border-cyan-300/60 bg-cyan-300/15 text-white'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              <Icon className="mb-2 h-4 w-4 text-cyan-200" />
              <span className="text-xs font-semibold">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 border-t border-white/10 pt-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="inline-flex items-center gap-2 text-slate-300">
            <Thermometer className="h-4 w-4 text-orange-200" />
            Body temperature
          </span>
          <strong className="text-white">{temperature.toFixed(1)} C</strong>
        </div>
        <input
          aria-label="Body temperature"
          type="range"
          min="36.5"
          max="42"
          step="0.1"
          value={temperature}
          onChange={(event) => onTemperatureChange(Number(event.target.value))}
          className="h-2 w-full cursor-pointer accent-orange-300"
        />
        <div className="mt-2 flex justify-between text-[10px] text-slate-500">
          <span>normal</span>
          <span>heat stress</span>
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-white/[0.06] p-3">
        <h2 className="text-base font-semibold text-white">{activeLayer.title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">{activeLayer.subtitle}</p>
      </div>

      <div className="mt-4">
        <div className="mb-2 flex justify-between text-[10px] uppercase tracking-[0.16em] text-slate-500">
          <span>Heat gradient</span>
          <span>{Math.round(heatLevel * 100)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-300 via-yellow-300 to-red-500">
          <div className="h-full border-r-4 border-white" style={{ width: `${Math.max(8, heatLevel * 100)}%` }} />
        </div>
      </div>
    </aside>
  );
}
