import { Shield, Target, Zap, Activity, Orbit, Sparkles, RefreshCw } from 'lucide-react';

export default function InfoOverlay({ 
  organelles = [], // Refactored: Default to an empty array to prevent 'undefined' crashes
  activeId, 
  setActiveId, 
  cameraMode, 
  setCameraMode, 
  resetView 
}) {
  // Refactored: Added optional chaining (?.) so it safely returns undefined if array is empty
  const activeOrganelle = organelles?.find(o => o.id === activeId);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 md:p-6 select-none font-sans">
      
      {/* TOP HEADER STATUS BAR */}
      <header className="w-full flex justify-between items-center pointer-events-auto bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 px-6 py-4 rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          <div>
            <h1 className="text-white font-bold tracking-wide text-sm md:text-base flex items-center gap-2">
              BIO-RENDER v2.0 <span className="text-xs px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">Active Matrix</span>
            </h1>
          </div>
        </div>
        <button 
          onClick={resetView}
          className="flex items-center gap-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 transition-all duration-200 active:scale-95"
        >
          <RefreshCw className="w-3 h-3" /> Reset Space
        </button>
      </header>

      {/* MAIN TWO-COLUMN WORKSPACE */}
      <div className="flex-1 my-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-end min-h-0 overflow-hidden">
        
        {/* LEFT COLUMN: INTERACTIVE CONTROLLER */}
        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-3 pointer-events-auto max-h-full overflow-y-auto pr-1">
          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-4 rounded-2xl shadow-xl">
            <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Orbit className="w-3.5 h-3.5 text-sky-400" /> System Controls
            </h3>
            
            {/* Camera Lock Toggles */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button 
                onClick={() => setCameraMode('orbit')}
                className={`text-xs py-2 px-3 rounded-xl border font-medium transition-all ${cameraMode === 'orbit' ? 'bg-sky-500/20 border-sky-500 text-sky-400' : 'bg-slate-800/40 border-slate-700/60 text-slate-400 hover:bg-slate-800'}`}
              >
                Free Orbit
              </button>
              <button 
                onClick={() => setCameraMode('focus')}
                className={`text-xs py-2 px-3 rounded-xl border font-medium transition-all ${cameraMode === 'focus' ? 'bg-sky-500/20 border-sky-500 text-sky-400' : 'bg-slate-800/40 border-slate-700/60 text-slate-400 hover:bg-slate-800'}`}
              >
                Target Track
              </button>
            </div>

            {/* Target Select List */}
            <div className="space-y-1">
              {/* Refactored: Added optional chaining here too just in case */}
              {organelles?.map((organelle) => (
                <button
                  key={organelle.id}
                  onClick={() => {
                    setActiveId(organelle.id);
                    setCameraMode('focus');
                  }}
                  className={`w-full text-left text-xs px-3 py-2.5 rounded-xl flex items-center justify-between border transition-all ${activeId === organelle.id ? 'bg-gradient-to-r from-sky-500/20 to-indigo-500/10 border-sky-500/50 text-white font-medium shadow-inner' : 'bg-slate-900/20 border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: organelle.color }} />
                    {organelle.name}
                  </span>
                  <Sparkles className={`w-3 h-3 opacity-0 transition-opacity ${activeId === organelle.id ? 'opacity-100 text-sky-400' : ''}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER INTERACTIVE COMPONENT GAP */}
        <div className="hidden md:block md:col-span-4 lg:col-span-5 h-full" />

        {/* RIGHT COLUMN: DYNAMIC STRUCTURAL READOUT */}
        <div className="md:col-span-4 flex flex-col pointer-events-auto max-h-full overflow-y-auto pl-1">
          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-6 rounded-3xl shadow-2xl">
            {activeOrganelle ? (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 shadow-md">
                    {activeOrganelle.id === 'membrane' && <Shield className="text-sky-400 w-5 h-5" />}
                    {activeOrganelle.id === 'nucleus' && <Target className="text-pink-400 w-5 h-5" />}
                    {activeOrganelle.id === 'mitochondria' && <Zap className="text-emerald-400 w-5 h-5" />}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Structural Target Data</span>
                    <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">{activeOrganelle.name}</h2>
                  </div>
                </div>

                <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-4">
                  {activeOrganelle.desc}
                </p>

                <div className="border-t border-slate-800/80 pt-4 mt-4 space-y-3">
                  <div>
                    <h4 className="text-[11px] font-mono uppercase text-slate-400 tracking-wider mb-1">Primary Function</h4>
                    <p className="text-xs text-slate-400 bg-slate-950/40 p-2.5 rounded-xl border border-slate-900 leading-normal">{activeOrganelle.function}</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1">
                    <span className="flex items-center gap-1"><Activity className="w-3 h-3 text-emerald-400" /> Metabolism: Peak</span>
                    <span>System: Standard</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center">
                <Orbit className="w-8 h-8 text-slate-600 mx-auto mb-3 animate-spin" style={{ animationDuration: '12s' }} />
                <h3 className="text-sm font-medium text-slate-400">No Target Specified</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                  Hover and click any component directly inside the 3D view or select from the console index to stream data.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}