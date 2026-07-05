import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleCloud = () => {
  const pointsRef = useRef();
  const count = 350;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 2.2 + Math.random() * 1.6;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.03;
      pointsRef.current.rotation.x = time * 0.015;
    }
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
        size={0.045}
        color="#a855f7"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const AICore = () => {
  const coreRef = useRef();
  const innerRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const cageRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Parallax & Slow Rotation
    const targetX = state.pointer.x * 0.35;
    const targetY = state.pointer.y * 0.35;

    if (coreRef.current) {
      coreRef.current.rotation.y = THREE.MathUtils.lerp(coreRef.current.rotation.y, targetX + time * 0.12, 0.05);
      coreRef.current.rotation.x = THREE.MathUtils.lerp(coreRef.current.rotation.x, -targetY + time * 0.06, 0.05);
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = -time * 0.2;
      const pulse = 1.0 + Math.sin(time * 2.0) * 0.08;
      innerRef.current.scale.set(pulse, pulse, pulse);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.45;
      ring1Ref.current.rotation.y = time * 0.22;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.33;
      ring2Ref.current.rotation.z = time * 0.18;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = time * 0.55;
      ring3Ref.current.rotation.x = time * 0.28;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = time * 0.06;
      cageRef.current.rotation.z = -time * 0.04;
    }
  });

  return (
    <group ref={coreRef} position={[0, 0, 0]}>
      {/* 1. Main Distorted Intelligence Glass Orb */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.95, 64, 64]} />
        <MeshDistortMaterial
          color="#3b82f6"
          emissive="#6366f1"
          emissiveIntensity={0.3}
          roughness={0.05}
          metalness={0.1}
          distort={0.25}
          speed={1.5}
          transmission={1.0}
          thickness={1.5}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* 2. Nested Pulsing Glowing Core */}
      <mesh ref={innerRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshBasicMaterial
          color="#d946ef"
          toneMapped={false}
        />
      </mesh>

      {/* 3. Outer Geodesic Research Network Cage */}
      <mesh ref={cageRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.75, 2]} />
        <meshStandardMaterial
          color="#4f46e5"
          wireframe
          transparent
          opacity={0.2}
          emissive="#8b5cf6"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* 4. Quantum Orbit Rings */}
      <mesh ref={ring1Ref} position={[0, 0, 0]}>
        <torusGeometry args={[1.3, 0.022, 16, 100]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={1.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={ring2Ref} position={[0, 0, 0]}>
        <torusGeometry args={[1.42, 0.016, 16, 100]} />
        <meshStandardMaterial
          color="#d946ef"
          emissive="#d946ef"
          emissiveIntensity={1.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={ring3Ref} position={[0, 0, 0]}>
        <torusGeometry args={[1.55, 0.012, 16, 100]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={1.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
};

export const Brain3D = () => {
  return (
    <div className="w-full h-full relative flex items-center justify-center overflow-visible bg-transparent">
      <Canvas
        camera={{ position: [0, 0, 6.8], fov: 45 }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <ambientLight intensity={0.4} />
        
        {/* Cinematic light rigs */}
        <pointLight position={[8, 8, 8]} intensity={2.5} color="#d946ef" />
        <pointLight position={[-8, -8, -8]} intensity={2.0} color="#06b6d4" />
        <directionalLight position={[0, 4, 3]} intensity={1.5} color="#4f46e5" />
        
        <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.6} floatingRange={[-0.25, 0.25]}>
          <AICore />
        </Float>
        
        <ParticleCloud />
        
        <Environment preset="city" />
        
        <OrbitControls enableZoom={false} enablePan={false} target={[0, 0, 0]} />
      </Canvas>
    </div>
  );
};

export default Brain3D;
