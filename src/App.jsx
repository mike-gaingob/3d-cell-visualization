import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react';
import { Activity, Droplets, HeartPulse, Microscope, RotateCcw, Zap } from 'lucide-react';
import InterfacePanel from './components/InterfacePanel';
import LandingPage from './components/LandingPage';
import MetricsOverlay from './components/MetricsOverlay';
import ProcessCards from './components/ProcessCards';

const HeatScene = lazy(() => import('./components/HeatScene'));

const LAYERS = [
  {
    id: 'organ',
    label: 'Organ',
    title: 'Organs cool the body',
    subtitle: 'Skin, sweat glands, and blood vessels work together to remove heat.',
    takeaway: 'Sweating releases water onto the skin. As it evaporates, heat leaves the body.',
    icon: Droplets,
  },
  {
    id: 'tissue',
    label: 'Tissue',
    title: 'Tissues move heat outward',
    subtitle: 'Skin, muscle, adipose tissue, and blood vessels coordinate thermoregulation.',
    takeaway: 'Vasodilation widens vessels, moving warm blood closer to the skin surface.',
    icon: HeartPulse,
  },
  {
    id: 'cell',
    label: 'Cell',
    title: 'Cells protect themselves',
    subtitle: 'Organelles respond to stress with ATP use and heat shock protein production.',
    takeaway: 'Mitochondria spend more ATP while heat shock proteins protect damaged proteins.',
    icon: Microscope,
  },
];

const PROCESS_CARDS = [
  {
    id: 'cellular',
    title: 'Cellular response',
    icon: Microscope,
    body: 'Heat increases enzyme activity and ATP demand. Cells produce heat shock proteins to protect damaged proteins.',
  },
  {
    id: 'tissue',
    title: 'Tissue response',
    icon: Droplets,
    body: 'Skin sweats and blood vessels widen. Muscle and adipose tissue help regulate heat movement through the body.',
  },
  {
    id: 'molecular',
    title: 'Molecular support',
    icon: Zap,
    body: 'Proteins, lipoproteins, glycoproteins, and ATP help transport materials and stabilize stressed cells.',
  },
  {
    id: 'homeostasis',
    title: 'Homeostasis',
    icon: HeartPulse,
    body: 'Negative feedback detects rising temperature, activates cooling responses, then slows them when temperature falls.',
  },
  {
    id: 'division',
    title: 'Prolonged heat',
    icon: Activity,
    body: 'Long exposure may damage organelles and disrupt mitosis in rapidly dividing cells.',
  },
];

const HOTSPOTS = [
  {
    id: 'sweat',
    layer: 'organ',
    label: 'Sweat gland',
    title: 'Sweating',
    color: '#38bdf8',
    coords: [0.35, 1.05, 0.45],
    camera: [0.2, 0.9, 4.4],
    copy: 'Sweat droplets form on the skin. Evaporation carries heat away from the body surface.',
  },
  {
    id: 'vessel',
    layer: 'tissue',
    label: 'Blood vessel',
    title: 'Vasodilation',
    color: '#ef4444',
    coords: [-0.7, -0.45, 0.25],
    camera: [-0.7, -0.35, 3.6],
    copy: 'Blood vessels expand so warm blood can release more heat near the skin.',
  },
  {
    id: 'hsp',
    layer: 'cell',
    label: 'Stress proteins',
    title: 'Heat shock proteins',
    color: '#a78bfa',
    coords: [0.65, 0.45, 0.2],
    camera: [0.65, 0.35, 2.2],
    copy: 'Heat shock proteins help stressed proteins refold and keep the cell functioning.',
  },
];

export default function App() {
  const controlsRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [layer, setLayer] = useState('organ');
  const [temperature, setTemperature] = useState(39.2);
  const [selectedHotspot, setSelectedHotspot] = useState('sweat');

  const heatLevel = useMemo(() => {
    const normalized = (temperature - 36.5) / 5.5;
    return Math.min(1, Math.max(0, normalized));
  }, [temperature]);

  const activeLayer = useMemo(() => LAYERS.find((item) => item.id === layer) ?? LAYERS[0], [layer]);
  const visibleHotspots = useMemo(() => HOTSPOTS.filter((spot) => spot.layer === layer), [layer]);
  const activeHotspot = useMemo(
    () => HOTSPOTS.find((spot) => spot.id === selectedHotspot) ?? visibleHotspots[0],
    [selectedHotspot, visibleHotspots],
  );

  const handleLayerChange = useCallback((nextLayer) => {
    setLayer(nextLayer);
    setSelectedHotspot(HOTSPOTS.find((spot) => spot.layer === nextLayer)?.id ?? 'sweat');
  }, []);

  const resetView = useCallback(() => {
    setLayer('organ');
    setTemperature(39.2);
    setSelectedHotspot('sweat');
    controlsRef.current?.reset();
  }, []);

  if (!started) {
    return <LandingPage onStart={() => setStarted(true)} />;
  }

  return (
    <main className="min-h-screen bg-[#090b10] text-slate-100 antialiased">
      <section className="relative min-h-screen overflow-hidden">
        <Suspense fallback={<div className="absolute inset-0 z-0 bg-[#090b10]" />}>
          <HeatScene
            activeHotspot={activeHotspot}
            compareMode={false}
            controlsRef={controlsRef}
            heatLevel={heatLevel}
            hotspots={visibleHotspots}
            layer={layer}
            onSelectHotspot={setSelectedHotspot}
            showFeedbackLoop={false}
            temperature={temperature}
            timeline={55}
          />
        </Suspense>

        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col">
          <header className="pointer-events-auto mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 md:px-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                Extreme Heat Response
              </p>
              <h1 className="mt-1 text-xl font-semibold text-white md:text-3xl">
                Cells, Tissues, and Organs
              </h1>
            </div>
            <button
              type="button"
              onClick={resetView}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-black/35 text-slate-200 backdrop-blur transition hover:bg-white/10"
              aria-label="Reset visualization"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </header>

          <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-4 px-4 pb-4 md:grid-cols-[300px_1fr_320px] md:px-6 md:pb-6">
            <InterfacePanel
              activeLayer={activeLayer}
              heatLevel={heatLevel}
              layer={layer}
              layers={LAYERS}
              onLayerChange={handleLayerChange}
              onTemperatureChange={setTemperature}
              temperature={temperature}
            />

            <div className="hidden md:block" aria-hidden="true" />

            <MetricsOverlay
              activeHotspot={activeHotspot}
              activeLayer={activeLayer}
              heatLevel={heatLevel}
              temperature={temperature}
            />
          </div>
        </div>
      </section>

      <ProcessCards cards={PROCESS_CARDS} heatLevel={heatLevel} />
    </main>
  );
}
