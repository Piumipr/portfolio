import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */
const ACCENT = '#8b5cf6';
const PARTICLE_COUNT = 120;
const LINK_DISTANCE = 1.4;
const CURSOR_RADIUS = 2.4;
const MAX_SEGMENTS = 450;

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ */
/* Procedural textures (zero external assets, strict CSP safe)         */
/* ------------------------------------------------------------------ */
function createWeatheredYellowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, '#f3be3c');
    grad.addColorStop(0.5, '#e0a224');
    grad.addColorStop(1, '#b87a14');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle brushed metal & retro wear flecks
    for (let i = 0; i < 420; i++) {
      const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const px = Math.abs(x) * size;
      const py = Math.abs(y) * size;
      const r = 0.6 + (i % 4) * 0.45;
      ctx.fillStyle =
        i % 3 === 0 ? 'rgba(72, 42, 8, 0.14)' : 'rgba(255, 240, 190, 0.12)';
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine faint horizontal scratch lines
    ctx.strokeStyle = 'rgba(60, 35, 6, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 24; i++) {
      const y = ((i * 37) % size) + 2;
      ctx.beginPath();
      ctx.moveTo((i * 53) % size, y);
      ctx.lineTo(((i * 53) % size) + 22, y + ((i % 3) - 1) * 3);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createHoloBeamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 128, 0, 0);
    grad.addColorStop(0, 'rgba(139, 92, 246, 0.42)');
    grad.addColorStop(0.35, 'rgba(99, 102, 241, 0.18)');
    grad.addColorStop(0.75, 'rgba(56, 189, 248, 0.05)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 128);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/* ------------------------------------------------------------------ */
/* 1. Interactive 3D Stylized Yellow Robot + Holographic Pedestal      */
/* ------------------------------------------------------------------ */
function CuteRobot3D() {
  const rootRef = useRef<THREE.Group>(null!);
  const bodyBounceRef = useRef<THREE.Group>(null!);
  const headRef = useRef<THREE.Group>(null!);
  const leftEyeRef = useRef<THREE.Group>(null!);
  const rightEyeRef = useRef<THREE.Group>(null!);
  const rightArmRef = useRef<THREE.Group>(null!);
  const leftArmRef = useRef<THREE.Group>(null!);
  const holoRingOuterRef = useRef<THREE.Mesh>(null!);
  const holoRingInnerRef = useRef<THREE.Mesh>(null!);
  const blinkTimerRef = useRef(2.4);
  const spinBoostRef = useRef(0);

  const [hovered, setHovered] = useState(false);
  const { viewport } = useThree();

  const yellowPaintMap = useMemo(() => createWeatheredYellowTexture(), []);
  const holoBeamMap = useMemo(() => createHoloBeamTexture(), []);

  // Curved retro wire antennae geometries
  const { leftAntennaGeo, rightAntennaGeo, rightTipPos } = useMemo(() => {
    const leftCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.28, 0.66, -0.02),
      new THREE.Vector3(-0.48, 1.15, 0.05),
      new THREE.Vector3(-0.88, 1.48, 0.08),
      new THREE.Vector3(-1.12, 1.46, 0.02),
      new THREE.Vector3(-0.98, 1.36, -0.02),
    ]);
    const rightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.28, 0.66, -0.02),
      new THREE.Vector3(0.46, 1.05, 0.04),
      new THREE.Vector3(0.68, 1.28, 0.02),
      new THREE.Vector3(0.56, 1.36, -0.04),
    ]);
    const beaconCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.42, 0.62, -0.08),
      new THREE.Vector3(0.52, 0.88, -0.06),
      new THREE.Vector3(0.58, 1.0, -0.04),
    ]);
    void beaconCurve;
    return {
      leftAntennaGeo: new THREE.TubeGeometry(leftCurve, 32, 0.022, 10, false),
      rightAntennaGeo: new THREE.TubeGeometry(rightCurve, 28, 0.022, 10, false),
      rightTipPos: [0.56, 1.36, -0.04] as [number, number, number],
    };
  }, []);

  useEffect(() => {
    return () => {
      yellowPaintMap.dispose();
      holoBeamMap.dispose();
      leftAntennaGeo.dispose();
      rightAntennaGeo.dispose();
      document.body.style.cursor = 'auto';
    };
  }, [yellowPaintMap, holoBeamMap, leftAntennaGeo, rightAntennaGeo]);

  // Responsive placement: cleanly occupies the right side of the Hero
  const isCompact = viewport.width < 9.2;
  const position = useMemo<[number, number, number]>(() => {
    if (viewport.width < 9.2) return [1.9, -1.85, -1.5];
    if (viewport.width < 12) return [viewport.width * 0.3, -0.18, -0.4];
    return [Math.min(viewport.width * 0.29, 3.85), -0.15, -0.2];
  }, [viewport.width]);

  const scale = viewport.width < 9.2 ? 0.56 : viewport.width < 12 ? 0.86 : 1.02;

  useFrame((state, delta) => {
    if (prefersReducedMotion) return;
    const elapsed = state.clock.getElapsedTime();

    // Subtle cursor-following head turn
    const targetHeadY = THREE.MathUtils.clamp(state.pointer.x * 0.45 - 0.18, -0.65, 0.45);
    const targetHeadX = THREE.MathUtils.clamp(-state.pointer.y * 0.28, -0.3, 0.3);
    headRef.current.rotation.y = THREE.MathUtils.damp(
      headRef.current.rotation.y,
      targetHeadY,
      5,
      delta
    );
    headRef.current.rotation.x = THREE.MathUtils.damp(
      headRef.current.rotation.x,
      targetHeadX,
      5,
      delta
    );

    // Subtle whole-body idle breathing & click spin decay
    bodyBounceRef.current.position.y = Math.sin(elapsed * 2.1) * 0.045;
    if (spinBoostRef.current > 0.01) {
      bodyBounceRef.current.rotation.y += delta * spinBoostRef.current;
      spinBoostRef.current = THREE.MathUtils.damp(spinBoostRef.current, 0, 3.2, delta);
    } else {
      bodyBounceRef.current.rotation.y = THREE.MathUtils.damp(
        bodyBounceRef.current.rotation.y,
        -0.22 + state.pointer.x * 0.12,
        3,
        delta
      );
    }

    // Expressive periodic eye blinking
    blinkTimerRef.current -= delta;
    let eyeScaleY = 1;
    if (blinkTimerRef.current <= 0) {
      const blinkPhase = -blinkTimerRef.current;
      if (blinkPhase < 0.08) {
        eyeScaleY = Math.max(0.08, 1 - blinkPhase / 0.08);
      } else if (blinkPhase < 0.16) {
        eyeScaleY = Math.min(1, (blinkPhase - 0.08) / 0.08 + 0.08);
      } else {
        blinkTimerRef.current = 2.6 + (Math.sin(elapsed * 3.7) * 0.5 + 0.5) * 2.4;
      }
    }
    leftEyeRef.current.scale.y = eyeScaleY;
    rightEyeRef.current.scale.y = eyeScaleY;

    // Gentle arm sway, and playful wave on hover
    const targetRightArmZ = hovered
      ? -1.25 + Math.sin(elapsed * 10) * 0.25
      : -0.22 + Math.sin(elapsed * 1.8) * 0.06;
    rightArmRef.current.rotation.z = THREE.MathUtils.damp(
      rightArmRef.current.rotation.z,
      targetRightArmZ,
      7,
      delta
    );
    leftArmRef.current.rotation.z =
      0.22 - Math.sin(elapsed * 1.8 + 0.8) * 0.06;

    // Rotating holographic pedestal rings
    holoRingOuterRef.current.rotation.z += delta * 0.35;
    holoRingInnerRef.current.rotation.z -= delta * 0.55;
  });

  if (isCompact) return null;

  return (
    <group
      ref={rootRef}
      position={position}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={() => {
        spinBoostRef.current = 7.5;
      }}
    >
      {/* Robot Character Group */}
      <group ref={bodyBounceRef} position={[0, -0.05, 0]}>
        {/* HEAD */}
        <group ref={headRef} position={[0, 0.78, 0]}>
          {/* Main golden-yellow rounded helmet */}
          <mesh scale={[1.08, 0.8, 0.88]} castShadow>
            <sphereGeometry args={[0.84, 48, 48]} />
            <meshStandardMaterial
              map={yellowPaintMap}
              roughness={0.34}
              metalness={0.38}
            />
          </mesh>

          {/* Dark gunmetal visor bezel */}
          <mesh position={[0, -0.02, 0.44]} scale={[1.04, 0.72, 0.55]}>
            <torusGeometry args={[0.64, 0.055, 20, 48]} />
            <meshStandardMaterial color="#1b1e28" roughness={0.35} metalness={0.75} />
          </mesh>

          {/* Glossy curved black visor screen */}
          <mesh position={[0, -0.02, 0.34]} scale={[0.96, 0.66, 0.58]}>
            <sphereGeometry args={[0.72, 40, 32]} />
            <meshStandardMaterial
              color="#04060b"
              roughness={0.08}
              metalness={0.55}
            />
          </mesh>

          {/* Left glowing cyan eye */}
          <group ref={leftEyeRef} position={[-0.27, 0.0, 0.74]}>
            <mesh scale={[1, 1.05, 0.45]}>
              <sphereGeometry args={[0.135, 24, 24]} />
              <meshStandardMaterial
                color="#e0faff"
                emissive="#38bdf8"
                emissiveIntensity={hovered ? 2.6 : 2.0}
                roughness={0.1}
              />
            </mesh>
            <mesh scale={[1.38, 1.38, 0.25]}>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshBasicMaterial color="#22d3ee" transparent opacity={0.22} />
            </mesh>
          </group>

          {/* Right glowing cyan eye */}
          <group ref={rightEyeRef} position={[0.27, 0.0, 0.74]}>
            <mesh scale={[1, 1.05, 0.45]}>
              <sphereGeometry args={[0.135, 24, 24]} />
              <meshStandardMaterial
                color="#e0faff"
                emissive="#38bdf8"
                emissiveIntensity={hovered ? 2.6 : 2.0}
                roughness={0.1}
              />
            </mesh>
            <mesh scale={[1.38, 1.38, 0.25]}>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshBasicMaterial color="#22d3ee" transparent opacity={0.22} />
            </mesh>
          </group>

          {/* Side Ear Cups (Left & Right) */}
          {([-1, 1] as const).map((side) => (
            <group key={side} position={[side * 0.91, -0.03, -0.02]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.21, 0.23, 0.14, 24]} />
                <meshStandardMaterial color="#252936" roughness={0.35} metalness={0.75} />
              </mesh>
              <mesh
                position={[side * 0.075, 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
              >
                <torusGeometry args={[0.14, 0.024, 14, 28]} />
                <meshStandardMaterial
                  color="#67e8f9"
                  emissive="#22d3ee"
                  emissiveIntensity={1.6}
                />
              </mesh>
            </group>
          ))}

          {/* Antennae Mounts & Curved Retro Wires */}
          <mesh position={[-0.28, 0.64, -0.02]}>
            <cylinderGeometry args={[0.05, 0.07, 0.08, 16]} />
            <meshStandardMaterial color="#2d3140" roughness={0.4} metalness={0.8} />
          </mesh>
          <mesh position={[0.28, 0.64, -0.02]}>
            <cylinderGeometry args={[0.05, 0.07, 0.08, 16]} />
            <meshStandardMaterial color="#2d3140" roughness={0.4} metalness={0.8} />
          </mesh>
          <mesh geometry={leftAntennaGeo}>
            <meshStandardMaterial color="#5c4928" roughness={0.45} metalness={0.7} />
          </mesh>
          <mesh geometry={rightAntennaGeo}>
            <meshStandardMaterial color="#5c4928" roughness={0.45} metalness={0.7} />
          </mesh>
          {/* Glowing cyan antenna beacon bulb */}
          <mesh position={rightTipPos}>
            <sphereGeometry args={[0.052, 18, 18]} />
            <meshStandardMaterial
              color="#cffafe"
              emissive="#38bdf8"
              emissiveIntensity={2.2}
            />
          </mesh>
        </group>

        {/* NECK COLLAR */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.22, 0.26, 0.16, 24]} />
          <meshStandardMaterial color="#232633" roughness={0.4} metalness={0.78} />
        </mesh>

        {/* TORSO */}
        <group position={[0, -0.44, 0]}>
          <mesh scale={[1.05, 1.0, 0.88]}>
            <capsuleGeometry args={[0.42, 0.36, 16, 32]} />
            <meshStandardMaterial
              map={yellowPaintMap}
              roughness={0.38}
              metalness={0.36}
            />
          </mesh>

          {/* Shoulder rim plate */}
          <mesh position={[0, 0.38, 0]}>
            <cylinderGeometry args={[0.38, 0.43, 0.08, 28]} />
            <meshStandardMaterial color="#2a2d3a" roughness={0.42} metalness={0.72} />
          </mesh>

          {/* Glowing Cyan Chest Reactor Core */}
          <group position={[0, 0.08, 0.38]}>
            <mesh>
              <torusGeometry args={[0.145, 0.032, 16, 32]} />
              <meshStandardMaterial color="#1f2330" roughness={0.35} metalness={0.8} />
            </mesh>
            <mesh position={[0, 0, 0.01]}>
              <circleGeometry args={[0.12, 28]} />
              <meshStandardMaterial
                color="#e0faff"
                emissive="#22d3ee"
                emissiveIntensity={hovered ? 2.4 : 1.7}
              />
            </mesh>
          </group>

          {/* Subtle belt band */}
          <mesh position={[0, -0.34, 0]} scale={[1.04, 1, 0.9]}>
            <cylinderGeometry args={[0.37, 0.34, 0.09, 28]} />
            <meshStandardMaterial color="#252836" roughness={0.45} metalness={0.75} />
          </mesh>
        </group>

        {/* LEFT ARM */}
        <group ref={leftArmRef} position={[-0.53, -0.18, 0]} rotation={[0, 0, 0.22]}>
          <mesh>
            <sphereGeometry args={[0.11, 20, 20]} />
            <meshStandardMaterial color="#262a37" roughness={0.4} metalness={0.78} />
          </mesh>
          <mesh position={[-0.08, -0.26, 0]} rotation={[0, 0, -0.14]}>
            <capsuleGeometry args={[0.085, 0.28, 12, 20]} />
            <meshStandardMaterial
              map={yellowPaintMap}
              roughness={0.38}
              metalness={0.36}
            />
          </mesh>
          <mesh position={[-0.12, -0.49, 0.03]}>
            <sphereGeometry args={[0.095, 18, 18]} />
            <meshStandardMaterial color="#262a37" roughness={0.45} metalness={0.75} />
          </mesh>
        </group>

        {/* RIGHT ARM (waves on hover) */}
        <group ref={rightArmRef} position={[0.53, -0.18, 0]} rotation={[0, 0, -0.22]}>
          <mesh>
            <sphereGeometry args={[0.11, 20, 20]} />
            <meshStandardMaterial color="#262a37" roughness={0.4} metalness={0.78} />
          </mesh>
          <mesh position={[0.08, -0.26, 0]} rotation={[0, 0, 0.14]}>
            <capsuleGeometry args={[0.085, 0.28, 12, 20]} />
            <meshStandardMaterial
              map={yellowPaintMap}
              roughness={0.38}
              metalness={0.36}
            />
          </mesh>
          <mesh position={[0.12, -0.49, 0.03]}>
            <sphereGeometry args={[0.095, 18, 18]} />
            <meshStandardMaterial color="#262a37" roughness={0.45} metalness={0.75} />
          </mesh>
        </group>

        {/* LEGS & FEET */}
        {([-0.2, 0.2] as const).map((x) => (
          <group key={x} position={[x, -0.98, 0]}>
            <mesh>
              <cylinderGeometry args={[0.08, 0.075, 0.24, 18]} />
              <meshStandardMaterial color="#2b2f3d" roughness={0.45} metalness={0.75} />
            </mesh>
            <mesh position={[0, -0.16, 0.07]} scale={[1, 0.55, 1.45]}>
              <sphereGeometry args={[0.13, 20, 16]} />
              <meshStandardMaterial color="#3c4254" roughness={0.42} metalness={0.7} />
            </mesh>
          </group>
        ))}
      </group>

      {/* HOLOGRAPHIC VIOLET / CYAN PEDESTAL */}
      <group position={[0, -1.26, 0]}>
        {/* Glowing center platform disc */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.78, 48]} />
          <meshBasicMaterial
            color="#7c3aed"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Outer rotating violet ring */}
        <mesh ref={holoRingOuterRef} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.88, 0.94, 64]} />
          <meshBasicMaterial
            color="#a78bfa"
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Inner counter-rotating cyan ring */}
        <mesh ref={holoRingInnerRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
          <ringGeometry args={[0.62, 0.66, 48]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Outer faint halo ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <ringGeometry args={[1.08, 1.11, 64]} />
          <meshBasicMaterial
            color="#8b5cf6"
            transparent
            opacity={0.28}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Soft upward holographic projection beam */}
        <mesh position={[0, 0.68, 0]}>
          <cylinderGeometry args={[1.05, 0.86, 1.36, 48, 1, true]} />
          <meshBasicMaterial
            map={holoBeamMap}
            transparent
            opacity={0.65}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Subtle cursor-linked constellation starfield                     */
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
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 2;
      velocities[i * 3] = (Math.random() - 0.5) * 0.08;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.08;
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
      const nextX = THREE.MathUtils.damp(points.current.position.x, -pointer.x * 0.22, 2, delta);
      const nextY = THREE.MathUtils.damp(points.current.position.y, -pointer.y * 0.14, 2, delta);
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
          size={0.032}
          sizeAttenuation
          transparent
          opacity={0.45}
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
        <lineBasicMaterial color={ACCENT} transparent opacity={0.22} />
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
        camera={{ position: [0, 0.1, 7.6], fov: 46 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
      >
        {/* Warm key + cool cyan fill + violet rim lighting for the yellow robot */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[-3, 5, 6]} intensity={2.1} color="#fff7ed" />
        <directionalLight position={[5, 2, 3]} intensity={1.1} color="#c4b5fd" />
        <pointLight position={[4, -2, 3]} intensity={2.2} color="#38bdf8" distance={14} />
        <pointLight position={[3, -1.8, 1]} intensity={1.8} color="#8b5cf6" distance={10} />

        <Constellation />
        <CuteRobot3D />
      </Canvas>
    </div>
  );
}
