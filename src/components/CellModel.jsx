import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial, Html } from '@react-three/drei';

// Generate random points for the cytoplasm/ribosomes particle cloud
const pPositions = new Float32Array(Array.from({ length: 700 }, () => (Math.random() - 0.5) * 5));

export default function CellModel({ activeId, setActiveId, setCameraMode }) {
  const [hovered, setHovered] = useState(null);
  const membraneRef = useRef();
  const nucleusRef = useRef();

  // Helper handling custom pointer behaviors on hover
  // REFACTORED: Removed 'e' since e.stopPropagation() isn't strictly needed for this simple mesh hierarchy
  const bindHover = (id) => ({
    onPointerOver: () => {
      setHovered(id);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: () => {
      setHovered(null);
      document.body.style.cursor = 'default';
    },
    onClick: () => {
      setActiveId(id);
      setCameraMode('focus'); // Transition camera focus automatically
    }
  });

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (membraneRef.current) {
      membraneRef.current.rotation.y = t * 0.03;
      membraneRef.current.rotation.x = t * 0.01;
    }
    if (nucleusRef.current) {
      nucleusRef.current.rotation.y = -t * 0.04;
    }
  });

  return (
    <group>
      {/* CELLULAR BOUNDARY MATRIX */}
      <mesh ref={membraneRef} {...bindHover('membrane')}>
        <sphereGeometry args={[2.3, 40, 40]} />
        <meshStandardMaterial
          color={activeId === 'membrane' ? '#38bdf8' : hovered === 'membrane' ? '#0ea5e9' : '#1e293b'}
          wireframe
          transparent
          opacity={activeId === 'membrane' ? 0.35 : 0.12}
          roughness={0.1}
        />
        {hovered === 'membrane' && (
          <Html distanceFactor={6} position={[0, 2.5, 0]} center>
            <div className="bg-slate-900/90 backdrop-blur-md border border-sky-500/50 text-sky-400 text-[10px] font-mono px-2 py-1 rounded shadow-lg pointer-events-none whitespace-nowrap uppercase tracking-wider">
              Cell Membrane
            </div>
          </Html>
        )}
      </mesh>

      {/* INTERNAL CELL MATRIX PARTICLES */}
      <Points positions={pPositions}>
        <PointMaterial color="#38bdf8" size={0.03} sizeAttenuation transparent opacity={0.4} />
      </Points>

      {/* THE CONTROL NUCLEUS */}
      <Float speed={2} floatIntensity={0.3}>
        <group ref={nucleusRef} position={[0, 0, 0]}>
          <mesh {...bindHover('nucleus')}>
            <sphereGeometry args={[0.75, 32, 32]} />
            <meshStandardMaterial
              color={activeId === 'nucleus' ? '#f43f5e' : '#ec4899'}
              emissive="#4c1d95"
              emissiveIntensity={activeId === 'nucleus' ? 1.2 : 0.4}
              roughness={0.3}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#d946ef" emissiveIntensity={2.5} />
          </mesh>
          {hovered === 'nucleus' && (
            <Html distanceFactor={5} position={[0, 1, 0]} center>
              <div className="bg-slate-900/90 backdrop-blur-md border border-pink-500/50 text-pink-400 text-[10px] font-mono px-2 py-1 rounded shadow-lg pointer-events-none whitespace-nowrap uppercase tracking-wider">
                Nucleus Core
              </div>
            </Html>
          )}
        </group>
      </Float>

      {/* MITOCHONDRIA STRUCTURES */}
      {[
        { pos: [-1.3, 0.6, 0.4], id: 'mitochondria' },
        { pos: [1.2, -0.5, -0.6], id: 'mitochondria' }
      ].map((item, idx) => (
        <Float key={idx} speed={2.5} floatIntensity={0.4} position={item.pos}>
          <mesh rotation={[0.6, 0.3, 0.2]} {...bindHover(item.id)}>
            <capsuleGeometry args={[0.22, 0.5, 6, 18]} />
            <meshStandardMaterial
              color={activeId === 'mitochondria' ? '#10b981' : '#34d399'}
              emissive="#064e3b"
              activeId={activeId === 'mitochondria' ? 2.5 : 0.8}
            />
            {hovered === 'mitochondria' && idx === 0 && (
              <Html distanceFactor={5} position={[0, 0.6, 0]} center>
                <div className="bg-slate-900/90 backdrop-blur-md border border-emerald-500/50 text-emerald-400 text-[10px] font-mono px-2 py-1 rounded shadow-lg pointer-events-none whitespace-nowrap uppercase tracking-wider">
                  Mitochondria
                </div>
              </Html>
            )}
          </mesh>
        </Float>
      ))}
    </group>
  );
}