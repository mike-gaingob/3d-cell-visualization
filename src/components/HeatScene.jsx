import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import HeatResponseModel from './HeatResponseModel';

const LAYER_CAMERA = {
  organ: new THREE.Vector3(0, 0.35, 6.2),
  tissue: new THREE.Vector3(0, 0.15, 4.6),
  cell: new THREE.Vector3(0, 0, 3.25),
};

const LAYER_TARGET = {
  organ: new THREE.Vector3(0, 0.15, 0),
  tissue: new THREE.Vector3(0, -0.1, 0),
  cell: new THREE.Vector3(0, 0, 0),
};

function CameraDirector({ activeHotspot, layer, transitionRef }) {
  const { camera, controls } = useThree();
  const desiredCamera = useMemo(
    () => new THREE.Vector3(...(activeHotspot?.camera ?? LAYER_CAMERA[layer].toArray())),
    [activeHotspot, layer],
  );
  const desiredTarget = useMemo(
    () => new THREE.Vector3(...(activeHotspot?.coords ?? LAYER_TARGET[layer].toArray())),
    [activeHotspot, layer],
  );

  useEffect(() => {
    transitionRef.current = true;
  }, [desiredCamera, desiredTarget, transitionRef]);

  useFrame(() => {
    if (!controls || !transitionRef.current) return;
    camera.position.lerp(desiredCamera, 0.08);
    controls.target.lerp(desiredTarget, 0.1);
    controls.update();

    if (camera.position.distanceTo(desiredCamera) < 0.035 && controls.target.distanceTo(desiredTarget) < 0.025) {
      camera.position.copy(desiredCamera);
      controls.target.copy(desiredTarget);
      controls.update();
      transitionRef.current = false;
    }
  });

  return null;
}

export default function HeatScene({
  activeHotspot,
  controlsRef,
  heatLevel,
  hotspots,
  layer,
  onSelectHotspot,
  temperature,
  timeline,
}) {
  const cameraTransitionRef = useRef(true);

  return (
    <div className="absolute inset-0 z-0 touch-none bg-[radial-gradient(circle_at_50%_42%,#1d2733_0%,#090b10_46%,#050608_100%)]">
      <Canvas
        camera={{ position: [0, 0.25, 6], fov: 43 }}
        dpr={[1, 1.25]}
        performance={{ min: 0.65 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#07090d']} />
        <fog attach="fog" args={['#07090d', 7, 13]} />
        <ambientLight intensity={0.55} />
        <directionalLight color="#f8fafc" intensity={2.1} position={[4, 5, 6]} />
        <pointLight color="#38bdf8" intensity={1.3} position={[-4, 1.5, 3]} />
        <pointLight color="#fb7185" intensity={1.2 + heatLevel} position={[3, 2, 2]} />

        <Suspense fallback={null}>
          <Stars count={55} depth={18} factor={2} fade speed={0.12} />
          <HeatResponseModel
            compareMode={false}
            heatLevel={heatLevel}
            hotspots={hotspots}
            layer={layer}
            onSelectHotspot={onSelectHotspot}
            showFeedbackLoop={false}
            temperature={temperature}
            timeline={timeline}
          />
        </Suspense>

        <CameraDirector activeHotspot={activeHotspot} layer={layer} transitionRef={cameraTransitionRef} />

        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableDamping
          dampingFactor={0.12}
          enablePan
          enableRotate
          enableZoom
          maxDistance={8}
          minDistance={1.45}
          panSpeed={0.72}
          rotateSpeed={0.55}
          screenSpacePanning
          target={LAYER_TARGET[layer]}
          zoomSpeed={0.68}
          onStart={() => {
            cameraTransitionRef.current = false;
          }}
        />

        <EffectComposer multisampling={0}>
          <Bloom intensity={0.45 + heatLevel * 0.55} luminanceThreshold={0.45} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
