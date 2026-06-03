import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import CellModel from './CellModel';

function CameraRig({ activeId, cameraMode, organelles }) {
  useFrame((state) => {
    // Automate camera framing updates if tracking mode is engaged
    if (cameraMode === 'focus' && activeId) {
      const targetData = organelles.find(o => o.id === activeId);
      if (targetData) {
        const targetPos = new THREE.Vector3(...targetData.coords);
        
        // Calculate offset position vector relative to the target item coordinates
        const desiredCamPos = new THREE.Vector3()
          .copy(targetPos)
          .add(new THREE.Vector3(0, 0, targetData.zoomDist));

        // Smoothly interpolate current camera properties toward targets
        state.camera.position.lerp(desiredCamPos, 0.05);
        state.camera.lookAt(targetPos);
      }
    }
  });
  return null;
}

export default function CellCanvas({ activeId, setActiveId, cameraMode, setCameraMode, organelles, controlsRef }) {
  return (
    <div className="absolute inset-0 w-full h-full bg-slate-950 z-0">
      <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }}>
        <ambientLight intensity={0.25} />
        <directionalLight position={[10, 12, 8]} intensity={2.2} />
        <pointLight position={[-10, -10, -8]} intensity={1.2} color="#0ea5e9" />
        
        <CellModel 
          activeId={activeId} 
          setActiveId={setActiveId} 
          setCameraMode={setCameraMode} 
        />
        
        <CameraRig 
          activeId={activeId} 
          cameraMode={cameraMode} 
          organelles={organelles} 
        />

        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableZoom={true}
          enableRotate={true}
          enablePan={true}
          minDistance={1.8}
          maxDistance={12}
          // If tracking focus, prevent user mouse inputs from fighting structural camera rig
          onChange={() => {
            if (cameraMode === 'focus') {
              // Disengage auto focus if user explicitly drags canvas to explore manually
              setCameraMode('orbit');
            }
          }}
        />

        <EffectComposer>
          <Bloom luminanceThreshold={0.15} luminanceSmoothing={0.85} intensity={1.2} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
