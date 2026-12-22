import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */
const ACCENT = '#8b5cf6';
const PARTICLE_COUNT = 140;
const LINK_DISTANCE = 1.6;
const CURSOR_RADIUS = 2.6;
const MAX_SEGMENTS = 600;

const TECH = [
  { name: 'React', target: '#skills' },
  { name: 'TypeScript', target: '#skills' },
  { name: 'Tailwind', target: '#skills' },
  { name: 'Node.js', target: '#skills' },
  { name: 'Next.js', target: '#projects' },
];

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ */
/* 1. Mouse-reactive wireframe polyhedron                              */
/* ------------------------------------------------------------------ */
function Polyhedron() {
  const group = useRef<THREE.Group>(null!);
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (prefersReducedMotion) return;
    const targetX = state.pointer.y * 0.5;
    const targetY = state.pointer.x * 0.7;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      3,
      delta
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      3,
      delta
    );
    mesh.current.rotation.y += delta * 0.15;
    mesh.current.rotation.z += delta * 0.05;
  });

  return (
    <group ref={group} position={[3.7, 0.1, -1.4]}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.25} />
      </mesh>
      {/* Faint inner core for depth */}
      <mesh>
        <icosahedronGeometry args={[0.98, 0]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.11} />
      </mesh>
      <TechOrbit />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Tech-stack orbit (hover = pause + label, click = scroll)         */
/* ------------------------------------------------------------------ */
function TechOrbit() {
  const orbit = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  useFrame((_, delta) => {
    if (prefersReducedMotion || hovered !== null) return;
    orbit.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={orbit} rotation={[0.4, 0, 0.2]}>
      {TECH.map((t, i) => {
        const angle = (i / TECH.length) * Math.PI * 2;
        const r = 2.7;
        const active = hovered === i;
        return (
          <group
            key={t.name}
            position={[Math.cos(angle) * r, 0, Math.sin(angle) * r]}
          >
            <mesh
              scale={active ? 1.8 : 1}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHovered(i);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHovered(null);
                document.body.style.cursor = 'auto';
              }}
              onClick={() =>
                document.querySelector(t.target)?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshBasicMaterial color={active ? '#ffffff' : ACCENT} />
            </mesh>
            {active && (
              <Html center distanceFactor={8} className="pointer-events-none">
                <div className="-translate-y-6 whitespace-nowrap rounded-lg border border-violet-500 bg-[#141028]/90 px-2.5 py-1 text-xs font-medium text-white shadow-lg backdrop-blur-sm">
                  {t.name}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Constellation particles that link up near the cursor             */
/* ------------------------------------------------------------------ */
function Constellation() {
  const points = useRef<THREE.Points>(null!);
  const lines = useRef<THREE.LineSegments>(null!);

  const { positions, velocities, linePositions } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      velocities[i * 3] = (Math.random() - 0.5) * 0.12;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.12;
      velocities[i * 3 + 2] = 0;
    }
    return {
      positions,
      velocities,
      linePositions: new Float32Array(MAX_SEGMENTS * 6),
    };
  }, []);

  useFrame((state, delta) => {
    const { pointer, viewport } = state;
    const cx = (pointer.x * viewport.width) / 2;
    const cy = (pointer.y * viewport.height) / 2;
    const halfW = 8;
    const halfH = 4.5;

    if (!prefersReducedMotion) {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ix = i * 3;
        positions[ix] += velocities[ix] * delta;
        positions[ix + 1] += velocities[ix + 1] * delta;
        if (positions[ix] > halfW) positions[ix] = -halfW;
        if (positions[ix] < -halfW) positions[ix] = halfW;
        if (positions[ix + 1] > halfH) positions[ix + 1] = -halfH;
        if (positions[ix + 1] < -halfH) positions[ix + 1] = halfH;
      }
      points.current.geometry.attributes.position.needsUpdate = true;
    }

    const near: number[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const dx = positions[i * 3] - cx;
      const dy = positions[i * 3 + 1] - cy;
      if (dx * dx + dy * dy < CURSOR_RADIUS * CURSOR_RADIUS) near.push(i);
    }

    let seg = 0;
    for (let a = 0; a < near.length && seg < MAX_SEGMENTS; a++) {
      for (let b = a + 1; b < near.length && seg < MAX_SEGMENTS; b++) {
        const i = near[a] * 3;
        const j = near[b] * 3;
        const dx = positions[i] - positions[j];
        const dy = positions[i + 1] - positions[j + 1];
        if (dx * dx + dy * dy < LINK_DISTANCE * LINK_DISTANCE) {
          linePositions.set(positions.subarray(i, i + 3), seg * 6);
          linePositions.set(positions.subarray(j, j + 3), seg * 6 + 3);
          seg++;
        }
      }
    }
    lines.current.geometry.setDrawRange(0, seg * 2);
    lines.current.geometry.attributes.position.needsUpdate = true;

    if (!prefersReducedMotion) {
      const nextX = THREE.MathUtils.damp(points.current.position.x, -pointer.x * 0.3, 2, delta);
      const nextY = THREE.MathUtils.damp(points.current.position.y, -pointer.y * 0.2, 2, delta);
      points.current.position.x = nextX;
      points.current.position.y = nextY;
      lines.current.position.x = nextX;
      lines.current.position.y = nextY;
    }
  });

  return (
    <>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#a5b4fc"
          size={0.036}
          sizeAttenuation
          transparent
          opacity={0.5}
        />
      </points>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
            usage={THREE.DynamicDrawUsage}
          />
        </bufferGeometry>
        <lineBasicMaterial color={ACCENT} transparent opacity={0.28} />
      </lineSegments>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Exported backdrop                                                   */
/* ------------------------------------------------------------------ */
export default function HeroBackdrop3D() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
      >
        <Constellation />
        <Polyhedron />
      </Canvas>
    </div>
  );
}
