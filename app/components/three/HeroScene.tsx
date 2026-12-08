"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
  Stars,
  Torus,
  Icosahedron,
  Octahedron,
} from "@react-three/drei";
import type { Group, Mesh } from "three";

function CoreOrb() {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.15;
      ref.current.rotation.y += delta * 0.2;
    }
  });
  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
      <Icosahedron ref={ref} args={[1.35, 24]}>
        <MeshDistortMaterial
          color="#4f46e5"
          emissive="#312e81"
          emissiveIntensity={0.25}
          transparent
          opacity={0.75}
          roughness={0.15}
          metalness={0.8}
          distort={0.42}
          speed={2.2}
        />
      </Icosahedron>
      <Icosahedron args={[1.75, 1]}>
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.18} />
      </Icosahedron>
    </Float>
  );
}

function Rings() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * 0.12;
  });
  return (
    <group ref={ref}>
      <Torus args={[2.4, 0.012, 16, 160]} rotation={[Math.PI / 2.4, 0, 0]}>
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.6} />
      </Torus>
      <Torus args={[2.9, 0.008, 16, 160]} rotation={[Math.PI / 1.8, 0.4, 0]}>
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.45} />
      </Torus>
    </group>
  );
}

function Satellites() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.35;
  });
  const items: { pos: [number, number, number]; color: string }[] = [
    { pos: [2.6, 0.6, 0], color: "#a78bfa" },
    { pos: [-2.4, -0.8, 0.8], color: "#22d3ee" },
    { pos: [0.4, 1.4, -2.5], color: "#f472b6" },
  ];
  return (
    <group ref={ref}>
      {items.map((it, i) => (
        <Float key={i} speed={3} floatIntensity={1.5}>
          <Octahedron args={[0.16]} position={it.pos}>
            <meshStandardMaterial color={it.color} emissive={it.color} emissiveIntensity={0.8} />
          </Octahedron>
        </Float>
      ))}
    </group>
  );
}

/** Tilts the whole scene toward the pointer for a parallax feel. */
function MouseRig({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    // On wide screens sit behind the portrait (right column); centred on mobile.
    const vw = state.viewport.width;
    const targetX = vw > 9 ? vw * 0.22 : 0;
    ref.current.position.x += (targetX - ref.current.position.x) * 0.08;
    const { x, y } = state.pointer;
    ref.current.rotation.y += (x * 0.35 - ref.current.rotation.y) * 0.05;
    ref.current.rotation.x += (-y * 0.25 - ref.current.rotation.x) * 0.05;
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroScene() {
  // Stop rendering the 3D scene while the hero is scrolled out of view.
  const [visible, setVisible] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0">
    <Canvas
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0, 8.5], fov: 50 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#a78bfa" />
      <pointLight position={[-5, -3, 2]} intensity={30} color="#22d3ee" />
      <Stars radius={60} depth={40} count={2500} factor={3} saturation={0} fade speed={0.6} />
      <MouseRig>
        <CoreOrb />
        <Rings />
        <Satellites />
        <Sparkles count={60} scale={7} size={2} speed={0.4} color="#c4b5fd" />
      </MouseRig>
    </Canvas>
    </div>
  );
}
