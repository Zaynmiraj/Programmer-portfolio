
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useState, useEffect } from "react";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const AnimatedSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.5;
      meshRef.current.rotation.y += 0.02;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 1.5;
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.1);
    }
  });

  return (
    <mesh ref={meshRef} scale={2} position={[3, 0, 0]}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        color="#8352FD"
        roughness={0.1}
        metalness={0.9}
        emissive="#4338CA"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
};

const AnimatedTorus = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.z += 0.02;
      meshRef.current.position.x = Math.cos(state.clock.elapsedTime * 1.2) * 3;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 2;
    }
  });

  return (
    <mesh ref={meshRef} position={[-3, 1, 0]} scale={1.5}>
      <torusGeometry args={[1, 0.4, 16, 100]} />
      <meshStandardMaterial
        color="#EC4899"
        roughness={0.2}
        metalness={0.8}
        emissive="#BE185D"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};

const AnimatedCube = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.015;
      meshRef.current.rotation.y += 0.02;
      meshRef.current.position.z = Math.sin(state.clock.elapsedTime * 1.5) * 2;
      meshRef.current.position.y = Math.cos(state.clock.elapsedTime * 1.2) * 1.5;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -2, 0]} scale={1.2}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#10B981"
        roughness={0.3}
        metalness={0.7}
        emissive="#059669"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};

const FloatingOctahedron = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.015;
      meshRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.7) * 4;
      meshRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.9) * 3;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 3, 0]} scale={1}>
      <octahedronGeometry args={[1]} />
      <meshStandardMaterial
        color="#F59E0B"
        roughness={0.1}
        metalness={0.9}
        emissive="#D97706"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};

const Particles = () => {
  const pointsRef = useRef<THREE.Points>(null);
  
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.005;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
    }
  });

  const particleCount = 200;
  const positions = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 15;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#60A5FA"
        size={0.08}
        transparent
        opacity={0.8}
      />
    </points>
  );
};

const ScrollBasedElements = () => {
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = scrollY * 0.002;
      meshRef.current.position.x = Math.sin(scrollY * 0.001) * 2;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -3]} scale={0.8}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#8B5CF6"
        roughness={0.2}
        metalness={0.8}
        emissive="#7C3AED"
        emissiveIntensity={0.15}
      />
    </mesh>
  );
};

export const Scene3D = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 opacity-90">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 75 }}
        dpr={[1, 2]}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#8352FD" />
          <pointLight position={[10, 10, 10]} intensity={0.8} color="#EC4899" />
          <spotLight position={[0, 10, 0]} intensity={0.5} color="#10B981" />
          
          <AnimatedSphere />
          <AnimatedTorus />
          <AnimatedCube />
          <FloatingOctahedron />
          <ScrollBasedElements />
          <Particles />
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            autoRotate={true}
            autoRotateSpeed={0.3}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
