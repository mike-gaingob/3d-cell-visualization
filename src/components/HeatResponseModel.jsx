import { Html, Line, PointMaterial, Points, RoundedBox, Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const red = new THREE.Color('#ef4444');
const tissueVessels = [-0.9, 0, 0.9];
const mitochondriaPositions = [
  [-0.75, 0.14, 0.18],
  [0.62, -0.25, -0.1],
  [0.28, 0.62, 0.05],
];
const atpPositions = Array.from({ length: 11 }, (_, index) => [
  Math.cos(index * 0.9) * 0.92,
  Math.sin(index * 1.4) * 0.65,
  Math.sin(index * 0.6) * 0.44,
]);

function useHeatColor(heatLevel, normalColor = '#38bdf8') {
  return useMemo(() => {
    const color = new THREE.Color(normalColor);
    color.lerp(red, heatLevel);
    return `#${color.getHexString()}`;
  }, [heatLevel, normalColor]);
}

function ClickableHotspots({ hotspots, offset = [0, 0, 0], onSelectHotspot }) {
  const [hovered, setHovered] = useState(null);

  return hotspots.map((spot) => (
    <group key={spot.id} position={[spot.coords[0] + offset[0], spot.coords[1] + offset[1], spot.coords[2] + offset[2]]}>
      <mesh
        onClick={(event) => {
          event.stopPropagation();
          onSelectHotspot(spot.id);
        }}
        onPointerOut={() => {
          setHovered(null);
          document.body.style.cursor = 'default';
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(spot.id);
          document.body.style.cursor = 'pointer';
        }}
      >
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial color={spot.color} emissive={spot.color} emissiveIntensity={1.8} />
      </mesh>
      <mesh scale={hovered === spot.id ? 1.35 : 1}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color={spot.color} transparent opacity={0.18} />
      </mesh>
      {hovered === spot.id && (
        <Html center distanceFactor={6} position={[0, 0.28, 0]}>
          <div className="whitespace-nowrap rounded-md border border-white/10 bg-black/70 px-2 py-1 text-[10px] font-semibold text-white shadow-xl backdrop-blur">
            {spot.label}
          </div>
        </Html>
      )}
    </group>
  ));
}

function SweatDroplets({ heatLevel }) {
  const groupRef = useRef(null);
  const drops = useMemo(
    () => Array.from({ length: 12 }, (_, index) => ({
      x: -1.1 + index * 0.2,
      y: 1.04 + (index % 3) * 0.08,
      z: 0.5 + Math.sin(index) * 0.06,
      size: 0.035 + (index % 4) * 0.008,
    })),
    [],
  );

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((drop, index) => {
      drop.position.y -= 0.0025 + heatLevel * 0.004;
      if (drop.position.y < 0.35) drop.position.y = drops[index].y;
    });
  });

  return (
    <group ref={groupRef}>
      {drops.map((drop, index) => (
        <mesh key={index} position={[drop.x, drop.y, drop.z]} scale={1 + heatLevel * 1.35}>
          <sphereGeometry args={[drop.size, 12, 12]} />
          <meshStandardMaterial color="#7dd3fc" transparent opacity={0.38 + heatLevel * 0.42} roughness={0.08} />
        </mesh>
      ))}
    </group>
  );
}

function OrganView({ heatLevel, isStress = true }) {
  const heatColor = useHeatColor(isStress ? heatLevel : 0.08, '#60a5fa');
  const vesselScale = 1 + (isStress ? heatLevel : 0.08) * 0.65;

  return (
    <group>
      <RoundedBox args={[2.7, 1.7, 0.42]} radius={0.18} smoothness={4} position={[0, 0.2, 0]}>
        <meshStandardMaterial color={heatColor} roughness={0.72} metalness={0.02} />
      </RoundedBox>
      <mesh position={[0, 0.58, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.65, 0.36, 24, 2]} />
        <meshStandardMaterial color="#f8b4a7" transparent opacity={0.66} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.05, 0.31]} rotation={[0, 0, Math.PI / 2]} scale={[vesselScale, 1, 1]}>
        <capsuleGeometry args={[0.08, 2.2, 5, 16]} />
        <meshStandardMaterial color="#dc2626" emissive="#7f1d1d" emissiveIntensity={0.8 + heatLevel} />
      </mesh>
      <mesh position={[-0.65, -0.15, 0.35]} rotation={[0.35, 0.2, -0.45]} scale={[vesselScale, 1, 1]}>
        <capsuleGeometry args={[0.055, 1.1, 4, 12]} />
        <meshStandardMaterial color="#f97316" emissive="#7c2d12" emissiveIntensity={0.7 + heatLevel * 0.8} />
      </mesh>
      <SweatDroplets heatLevel={isStress ? heatLevel : 0.05} />
    </group>
  );
}

function TissueView({ heatLevel, isStress = true }) {
  const stress = isStress ? heatLevel : 0.08;

  return (
    <group>
      <RoundedBox args={[2.65, 0.55, 0.56]} radius={0.08} position={[0, 0.72, 0]}>
        <meshStandardMaterial color="#e9a08f" roughness={0.78} />
      </RoundedBox>
      <RoundedBox args={[2.65, 0.72, 0.58]} radius={0.08} position={[0, 0.08, 0]}>
        <meshStandardMaterial color="#c95b62" roughness={0.68} />
      </RoundedBox>
      <RoundedBox args={[2.65, 0.55, 0.58]} radius={0.08} position={[0, -0.58, 0]}>
        <meshStandardMaterial color="#f1c232" roughness={0.84} />
      </RoundedBox>
      {tissueVessels.map((x, index) => (
        <mesh key={x} position={[x, -0.05 + index * 0.06, 0.36]} rotation={[0, 0, Math.PI / 2]} scale={[1 + stress * 0.75, 1, 1]}>
          <capsuleGeometry args={[0.08 + stress * 0.03, 1.12, 5, 16]} />
          <meshStandardMaterial color={index === 1 ? '#ef4444' : '#b91c1c'} emissive="#7f1d1d" emissiveIntensity={0.55 + stress} />
        </mesh>
      ))}
      <Line
        color="#38bdf8"
        dashed
        lineWidth={1}
        points={[
          [-1.2, 0.92, 0.42],
          [-0.55, 1.16, 0.42],
          [0.2, 1.02, 0.42],
          [1.08, 1.2, 0.42],
        ]}
      />
    </group>
  );
}

function CellView({ heatLevel, isStress = true }) {
  const groupRef = useRef(null);
  const hspPositions = useMemo(() => {
    const positions = [];
    for (let index = 0; index < 72; index += 1) {
      positions.push(
        Math.sin(index * 12.9898) * 1.08,
        Math.cos(index * 7.233) * 0.92,
        Math.sin(index * 3.917) * 1.02,
      );
    }
    return new Float32Array(positions);
  }, []);
  const stress = isStress ? heatLevel : 0.05;
  const cellColor = useHeatColor(stress, '#38bdf8');
  const atpVisible = Math.max(3, Math.round(11 - stress * 8));

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.18;
    groupRef.current.rotation.x = Math.cos(t * 0.18) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[1.18, 32, 32]} />
        <meshStandardMaterial color={cellColor} transparent opacity={0.2} roughness={0.2} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.58, 24, 24]} />
        <meshStandardMaterial color="#f472b6" emissive="#831843" emissiveIntensity={0.35 + stress * 0.7} roughness={0.35} />
      </mesh>
      {mitochondriaPositions.map((pos, index) => (
        <mesh key={index} position={pos} rotation={[0.4, 0.2 + index, 0.7]}>
          <capsuleGeometry args={[0.095, 0.38, 5, 14]} />
          <meshStandardMaterial color="#f59e0b" emissive="#92400e" emissiveIntensity={0.65 + stress * 0.9} roughness={0.42} />
        </mesh>
      ))}
      {atpPositions.map((position, index) => (
        <mesh
          key={index}
          position={position}
          scale={index < atpVisible ? 1 : 0.25}
        >
          <sphereGeometry args={[0.035, 10, 10]} />
          <meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={index < atpVisible ? 1.4 : 0.15} transparent opacity={index < atpVisible ? 0.95 : 0.18} />
        </mesh>
      ))}
      <Points positions={hspPositions}>
        <PointMaterial color="#c4b5fd" size={0.027 + stress * 0.018} transparent opacity={0.16 + stress * 0.5} sizeAttenuation />
      </Points>
    </group>
  );
}

function FeedbackLoop({ heatLevel }) {
  const loopRef = useRef(null);

  useFrame(({ clock }) => {
    if (loopRef.current) loopRef.current.rotation.z = clock.elapsedTime * 0.08;
  });

  return (
    <group ref={loopRef} position={[0, -1.75, 0]}>
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[0.72, 0.015, 8, 64, Math.PI * 1.65]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.8 + heatLevel} />
      </mesh>
      <Text color="#e0f2fe" fontSize={0.085} maxWidth={1.6} position={[0, 0, 0.05]} textAlign="center">
        negative feedback cools body
      </Text>
      {[0, 1, 2].map((index) => (
        <mesh key={index} position={[Math.cos(index * 2.1) * 0.73, Math.sin(index * 2.1) * 0.73, 0.02]} rotation={[0, 0, index * 2.1 - 0.5]}>
          <coneGeometry args={[0.055, 0.13, 12]} />
          <meshStandardMaterial color="#67e8f9" emissive="#06b6d4" emissiveIntensity={1.2} />
        </mesh>
      ))}
    </group>
  );
}

function BodySystem({ heatLevel, hotspots, layer, onSelectHotspot, showFeedbackLoop, isStress = true, offset = [0, 0, 0], scale = 1 }) {
  return (
    <group position={offset} scale={scale}>
      {layer === 'organ' && <OrganView heatLevel={heatLevel} isStress={isStress} />}
      {layer === 'tissue' && <TissueView heatLevel={heatLevel} isStress={isStress} />}
      {layer === 'cell' && <CellView heatLevel={heatLevel} isStress={isStress} />}
      {showFeedbackLoop && isStress && <FeedbackLoop heatLevel={heatLevel} />}
      <ClickableHotspots hotspots={hotspots} onSelectHotspot={onSelectHotspot} />
    </group>
  );
}

export default function HeatResponseModel({
  compareMode,
  heatLevel,
  hotspots,
  layer,
  onSelectHotspot,
  showFeedbackLoop,
}) {
  if (compareMode) {
    return (
      <group>
        <BodySystem heatLevel={0.08} hotspots={[]} isStress={false} layer={layer} offset={[-1.55, 0, 0]} onSelectHotspot={onSelectHotspot} scale={0.78} showFeedbackLoop={false} />
        <BodySystem heatLevel={heatLevel} hotspots={hotspots} isStress layer={layer} offset={[1.55, 0, 0]} onSelectHotspot={onSelectHotspot} scale={0.78} showFeedbackLoop={showFeedbackLoop} />
        <Text color="#bae6fd" fontSize={0.13} position={[-1.55, 1.55, 0]} textAlign="center">normal</Text>
        <Text color="#fecaca" fontSize={0.13} position={[1.55, 1.55, 0]} textAlign="center">heat stress</Text>
      </group>
    );
  }

  return (
    <BodySystem
      heatLevel={heatLevel}
      hotspots={hotspots}
      isStress
      layer={layer}
      onSelectHotspot={onSelectHotspot}
      showFeedbackLoop={showFeedbackLoop}
    />
  );
}
