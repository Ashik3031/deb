"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  paused: boolean;
}

function AtmosphericParticles({ paused }: { paused: boolean }) {
  const pointsRef = React.useRef<THREE.Points>(null);

  const positions = React.useMemo(() => {
    const count = 240;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for consistent visual polish
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      arr[i * 3] = (rx - 0.5) * 20;
      arr[i * 3 + 1] = ry * 9 - 1.2;
      arr[i * 3 + 2] = -rz * 28 + 5;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (paused || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.018;
    pointsRef.current.position.y = Math.sin(Date.now() * 0.00045) * 0.18;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#78EEFF"
        size={0.055}
        transparent
        opacity={0.62}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function DubaiSkyline() {
  const towers = React.useMemo(
    () => [
      { x: -6.2, w: 0.7, h: 3.1, z: -18.8 },
      { x: -5.1, w: 0.65, h: 4.3, z: -19.2 },
      { x: -3.9, w: 0.85, h: 5.4, z: -18.6 },
      { x: -2.6, w: 0.72, h: 4.1, z: -18.2 },
      { x: -1.5, w: 0.68, h: 5.8, z: -19.0 },
      { x: 1.5, w: 0.72, h: 5.5, z: -19.0 },
      { x: 2.7, w: 0.82, h: 4.6, z: -18.4 },
      { x: 3.9, w: 0.75, h: 5.2, z: -18.8 },
      { x: 5.1, w: 0.65, h: 3.9, z: -19.2 },
      { x: 6.2, w: 0.75, h: 2.9, z: -18.6 },
    ],
    []
  );

  return (
    <group position={[0, -2.0, 0]}>
      {/* Central Burj-inspired tiered spire */}
      <group position={[0, 0, -19.6]}>
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.38, 0.72, 4.4, 6]} />
          <meshStandardMaterial color="#0A2547" emissive="#168BFF" emissiveIntensity={0.28} metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 5.2, 0]}>
          <cylinderGeometry args={[0.2, 0.38, 2.8, 6]} />
          <meshStandardMaterial color="#0F3562" emissive="#00D9FF" emissiveIntensity={0.42} metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 7.2, 0]}>
          <cylinderGeometry args={[0.04, 0.18, 1.8, 6]} />
          <meshStandardMaterial color="#78EEFF" emissive="#78EEFF" emissiveIntensity={0.95} />
        </mesh>
        <mesh position={[0, 8.6, 0]}>
          <cylinderGeometry args={[0.01, 0.035, 1.4, 6]} />
          <meshBasicMaterial color="#78EEFF" />
        </mesh>
      </group>

      {/* Flanking futuristic skyline silhouettes */}
      {towers.map((t, idx) => (
        <group key={idx} position={[t.x, t.h / 2, t.z]}>
          <mesh>
            <boxGeometry args={[t.w, t.h, 0.65]} />
            <meshStandardMaterial
              color="#071B36"
              emissive="#168BFF"
              emissiveIntensity={0.18 + (idx % 3) * 0.08}
              metalness={0.65}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, t.h / 2 + 0.03, 0.33]}>
            <boxGeometry args={[t.w * 0.85, 0.04, 0.03]} />
            <meshBasicMaterial color="#00D9FF" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function IlluminatedPortal({
  scrollProgressRef,
  paused,
}: SceneProps) {
  const outerRingRef = React.useRef<THREE.Mesh>(null);
  const innerRingRef = React.useRef<THREE.Mesh>(null);
  const beaconRef = React.useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const progress = scrollProgressRef.current;
    if (!paused) {
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z += delta * 0.08;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.z -= delta * 0.12;
      }
    }
    if (beaconRef.current) {
      const pulse = paused ? 0 : Math.sin(state.clock.elapsedTime * 1.4) * 1.5;
      beaconRef.current.intensity = 16 + progress * 14 + pulse;
    }
  });

  return (
    <group position={[0, 0.65, -8.5]}>
      {/* Outer architectural gateway ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[3.55, 0.09, 20, 96]} />
        <meshStandardMaterial
          color="#0B2A4D"
          emissive="#168BFF"
          emissiveIntensity={0.9}
          metalness={0.85}
          roughness={0.15}
        />
      </mesh>

      {/* Primary cyan luminous gateway ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[3.12, 0.055, 16, 96]} />
        <meshStandardMaterial
          color="#78EEFF"
          emissive="#00D9FF"
          emissiveIntensity={2.1}
          roughness={0.1}
        />
      </mesh>

      {/* Architectural vertical framing pillars */}
      {[-3.95, 3.95].map((x, idx) => (
        <mesh key={idx} position={[x, -0.35, -0.15]}>
          <boxGeometry args={[0.16, 5.2, 0.28]} />
          <meshStandardMaterial
            color="#0B1E38"
            emissive="#168BFF"
            emissiveIntensity={0.35}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Soft horizon halo behind the portal */}
      <mesh position={[0, 0.1, -1.8]}>
        <circleGeometry args={[3.05, 48]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.075} />
      </mesh>

      <pointLight
        ref={beaconRef}
        position={[0, 0.4, 0.6]}
        color="#00D9FF"
        intensity={16}
        distance={26}
      />
    </group>
  );
}

function GlowingPathway({ paused }: { paused: boolean }) {
  const pulseLinesRef = React.useRef<THREE.Group>(null);

  useFrame((state) => {
    if (paused || !pulseLinesRef.current) return;
    const t = state.clock.elapsedTime;
    pulseLinesRef.current.children.forEach((child, idx) => {
      const z = ((t * 2.1 + idx * 2.4) % 16) - 12.5;
      child.position.z = z;
    });
  });

  return (
    <group position={[0, -2.0, 0]}>
      {/* Reflective dark ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -8]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial
          color="#020B1C"
          metalness={0.75}
          roughness={0.38}
        />
      </mesh>

      {/* Main illuminated pathway surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4.5]}>
        <planeGeometry args={[2.45, 22]} />
        <meshStandardMaterial
          color="#071B36"
          emissive="#168BFF"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>

      {/* Glowing cyan pathway edge rails */}
      {[-1.24, 1.24].map((x, idx) => (
        <mesh key={idx} position={[x, 0.02, -4.5]}>
          <boxGeometry args={[0.05, 0.03, 22]} />
          <meshBasicMaterial color="#00D9FF" />
        </mesh>
      ))}

      {/* Flowing energy chevrons along pathway */}
      <group ref={pulseLinesRef}>
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh key={i} position={[0, 0.03, -12 + i * 2.4]}>
            <boxGeometry args={[1.6, 0.015, 0.06]} />
            <meshBasicMaterial color="#78EEFF" transparent opacity={0.45} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function HumanSilhouette() {
  return (
    <group position={[0, -2.0, -2.8]}>
      {/* Ground glow under figure */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <circleGeometry args={[0.52, 24]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.22} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.62, 0]}>
        <sphereGeometry args={[0.135, 20, 20]} />
        <meshStandardMaterial
          color="#041024"
          emissive="#00D9FF"
          emissiveIntensity={0.22}
          roughness={0.4}
        />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 1.12, 0]}>
        <capsuleGeometry args={[0.16, 0.5, 8, 16]} />
        <meshStandardMaterial
          color="#041024"
          emissive="#168BFF"
          emissiveIntensity={0.18}
          roughness={0.4}
        />
      </mesh>
      {/* Stride legs */}
      <mesh position={[-0.09, 0.44, 0.07]} rotation={[0.16, 0, 0.04]}>
        <capsuleGeometry args={[0.065, 0.62, 6, 12]} />
        <meshStandardMaterial color="#041024" roughness={0.5} />
      </mesh>
      <mesh position={[0.09, 0.44, -0.09]} rotation={[-0.18, 0, -0.04]}>
        <capsuleGeometry args={[0.065, 0.62, 6, 12]} />
        <meshStandardMaterial color="#041024" roughness={0.5} />
      </mesh>
    </group>
  );
}

function FloatingAbstractNodes({ paused }: { paused: boolean }) {
  const groupRef = React.useRef<THREE.Group>(null);
  const nodes = React.useMemo(
    () => [
      { pos: [-4.1, 1.2, -3.5] as [number, number, number], scale: 0.36 },
      { pos: [4.2, 1.4, -4.1] as [number, number, number], scale: 0.32 },
      { pos: [-3.4, -0.4, -5.2] as [number, number, number], scale: 0.28 },
      { pos: [3.6, -0.2, -5.6] as [number, number, number], scale: 0.3 },
      { pos: [-2.6, 2.3, -6.2] as [number, number, number], scale: 0.24 },
      { pos: [2.8, 2.2, -6.0] as [number, number, number], scale: 0.25 },
    ],
    []
  );

  useFrame((state) => {
    if (paused || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      child.position.y = nodes[i].pos[1] + Math.sin(t * 0.7 + i * 1.3) * 0.22;
      child.rotation.y = t * 0.18 + i;
      child.rotation.x = t * 0.12 + i;
    });
  });

  return (
    <group ref={groupRef}>
      {nodes.map((n, idx) => (
        <mesh key={idx} position={n.pos} scale={n.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#0B2545"
            emissive="#00D9FF"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}
    </group>
  );
}

function CameraAndAtmosphere({ scrollProgressRef, paused }: SceneProps) {
  const bgColor = React.useMemo(() => new THREE.Color("#020B1C"), []);
  const brightColor = React.useMemo(() => new THREE.Color("#072142"), []);
  const targetColor = React.useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const p = scrollProgressRef.current;
    // Controlled, cinematic scroll progression — subtle forward glide & brightening horizon
    const desiredZ = 5.4 - p * 1.85;
    const desiredY = 0.55 + p * 0.25;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, desiredZ, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, desiredY, 0.06);
    if (!paused) {
      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        Math.sin(state.clock.elapsedTime * 0.22) * 0.16,
        0.04
      );
    }
    state.camera.lookAt(0, 0.35, -10);

    targetColor.copy(bgColor).lerp(brightColor, p * 0.85);
    if (state.scene.fog instanceof THREE.Fog) {
      state.scene.fog.color.copy(targetColor);
    }
  });

  return null;
}

export default function HeroScene3D({
  scrollProgressRef,
  paused,
}: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.55, 5.4], fov: 46, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <fog attach="fog" args={["#020B1C", 8, 30]} />
      <ambientLight intensity={0.42} color="#8CC8FF" />
      <directionalLight position={[0, 8, -12]} intensity={1.15} color="#78EEFF" />
      <directionalLight position={[-6, 4, 4]} intensity={0.45} color="#168BFF" />

      <CameraAndAtmosphere scrollProgressRef={scrollProgressRef} paused={paused} />
      <IlluminatedPortal scrollProgressRef={scrollProgressRef} paused={paused} />
      <DubaiSkyline />
      <GlowingPathway paused={paused} />
      <HumanSilhouette />
      <FloatingAbstractNodes paused={paused} />
      <AtmosphericParticles paused={paused} />
    </Canvas>
  );
}
