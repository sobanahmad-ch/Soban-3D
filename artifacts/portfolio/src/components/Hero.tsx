import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { WebGLConditional } from "./WebGLBoundary";

function AbstractShape({ position, rotation, color }: { position: [number, number, number], rotation: [number, number, number], color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.007;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position} rotation={rotation}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={0.5} />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const count = 1000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#3b82f6" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#3b82f6" />
      <pointLight position={[-10, -10, -10]} intensity={1.5} color="#8b5cf6" />
      <AbstractShape position={[-3, 1, -2]} rotation={[0, 0, 0]} color="#3b82f6" />
      <AbstractShape position={[3, -1, -3]} rotation={[Math.PI / 4, Math.PI / 4, 0]} color="#8b5cf6" />
      <AbstractShape position={[0, -2, -5]} rotation={[Math.PI / 2, 0, Math.PI / 4]} color="#0ea5e9" />
      <ParticleField />
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
    </Canvas>
  );
}

function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1224] to-[#090d1a]" />
      <div className="hero-particle-bg absolute inset-0" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="floating-shape absolute border border-blue-500/20 rounded-sm"
          style={{
            width: `${40 + i * 20}px`,
            height: `${40 + i * 20}px`,
            top: `${15 + i * 12}%`,
            left: `${5 + i * 15}%`,
            animationDelay: `${i * 0.8}s`,
            animationDuration: `${4 + i}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <WebGLConditional fallback={<HeroFallback />}>
          <Suspense fallback={<HeroFallback />}>
            <HeroScene />
          </Suspense>
        </WebGLConditional>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-4">
            System Online
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display text-white mb-6 drop-shadow-lg">
            Soban Ahmad
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light mb-8 max-w-2xl mx-auto">
            Frontend &amp; Full-Stack Developer crafting{" "}
            <span className="text-white font-medium">precision-engineered</span> web experiences.
          </p>
          <div className="flex items-center justify-center gap-4 pointer-events-auto">
            <a
              href="#projects"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 bg-card border border-border text-foreground rounded-md font-medium hover:bg-muted transition-colors"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-[2px] h-16 bg-gradient-to-b from-primary/50 to-transparent mx-auto animate-bounce" />
      </div>
    </section>
  );
}
