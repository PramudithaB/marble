"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { createMarbleTexture } from "./marbleTexture";

function useMarbleTexture(kind, seed) {
  const gl = useThree((s) => s.gl);
  const target = useMemo(() => createMarbleTexture(gl, kind, seed), [gl, kind, seed]);
  useEffect(() => () => target.dispose(), [target]);
  return target.texture;
}

function Slab({ kind, seed, size, position, rotation, roughness = 0.12 }) {
  const map = useMarbleTexture(kind, seed);
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={size} />
      <meshPhysicalMaterial
        map={map}
        roughness={roughness}
        clearcoat={1}
        clearcoatRoughness={0.06}
        reflectivity={0.6}
        envMapIntensity={1.1}
      />
    </mesh>
  );
}

function GoldBar({ position, rotation, args }) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={args} />
      <meshStandardMaterial color="#c5a46d" metalness={1} roughness={0.22} envMapIntensity={1.4} />
    </mesh>
  );
}

function Rig({ children }) {
  const group = useRef();
  useFrame((state, delta) => {
    const { x, y } = state.pointer;
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.35 + x * 0.22, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.08 - y * 0.12, 3, delta);
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, x * 0.35, 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.1 + y * 0.25, 2, delta);
    state.camera.lookAt(0, 0, 0);
  });
  return <group ref={group}>{children}</group>;
}

export default function MarbleScene() {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);

  // Stop rendering when the hero is scrolled out of view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.1, 10], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} color="#fff4e2" />
        <directionalLight position={[-5, -2, 3]} intensity={0.35} color="#c5a46d" />

        <Rig>
          <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.45}>
            {/* Nero marble slab behind */}
            <Slab kind="nero" seed={19} size={[2.3, 3.3, 0.12]} position={[1.15, 0.35, -0.9]} rotation={[0.05, -0.2, 0.12]} roughness={0.1} />
            {/* Main Calacatta slab */}
            <Slab kind="calacatta" seed={7} size={[2.6, 3.6, 0.16]} position={[-0.25, -0.05, 0]} rotation={[0, 0.12, -0.06]} />
            {/* Gold inlay bars */}
            <GoldBar args={[0.04, 3.4, 0.05]} position={[1.18, -0.05, 0.12]} rotation={[0, 0.12, -0.06]} />
            <GoldBar args={[1.5, 0.035, 0.05]} position={[-0.75, -1.95, 0.25]} rotation={[0, 0.12, -0.06]} />
          </Float>
          <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.9}>
            <Slab kind="calacatta" seed={3} size={[0.8, 0.8, 0.1]} position={[-1.9, 1.55, 0.7]} rotation={[0.3, 0.5, 0.25]} />
          </Float>
        </Rig>

        <ContactShadows position={[0, -2.35, 0]} opacity={0.45} scale={9} blur={2.6} far={3.5} color="#000000" />

        {/* Studio lighting built from light-formers: no external HDR download */}
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2.2} position={[0, 4, 3]} scale={[8, 1.2, 1]} color="#fff6e8" />
          <Lightformer intensity={1.2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer intensity={1.6} position={[5, 0, 1]} rotation-y={-Math.PI / 2} scale={[4, 4, 1]} color="#e0c79c" />
          <Lightformer form="ring" intensity={1.2} position={[0, 0, 6]} scale={3} color="#ffffff" />
        </Environment>
      </Canvas>
    </div>
  );
}
