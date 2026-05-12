import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import { WebGLConditional } from "./WebGLBoundary";

const SKILLS = [
  "JavaScript", "React", "TypeScript", "Node.js",
  "Three.js", "Tailwind CSS", "Git", "REST APIs",
  "Next.js", "GraphQL", "PostgreSQL", "Framer Motion"
];

function WordCloud() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {SKILLS.map((word, i) => {
        const phi = Math.acos(-1 + (2 * i) / SKILLS.length);
        const theta = Math.sqrt(SKILLS.length * Math.PI) * phi;
        const x = 4 * Math.cos(theta) * Math.sin(phi);
        const y = 4 * Math.sin(theta) * Math.sin(phi);
        const z = 4 * Math.cos(phi);

        return (
          <Float key={word} speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Text
              position={[x, y, z]}
              rotation={[0, Math.atan2(x, z), 0]}
              fontSize={0.6}
              color={i % 2 === 0 ? "#3b82f6" : "#8b5cf6"}
              anchorX="center"
              anchorY="middle"
              material-toneMapped={false}
            >
              {word}
            </Text>
          </Float>
        );
      })}
    </group>
  );
}

function SkillCloud3D() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <WordCloud />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}

function SkillFallback() {
  return (
    <div className="h-full flex flex-wrap items-center justify-center gap-3 p-8">
      {SKILLS.map((skill, i) => (
        <motion.span
          key={skill}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, duration: 0.4 }}
          whileHover={{ scale: 1.1 }}
          className="px-5 py-2.5 rounded-full border font-mono text-sm cursor-default"
          style={{
            borderColor: i % 2 === 0 ? "rgba(59,130,246,0.4)" : "rgba(139,92,246,0.4)",
            color: i % 2 === 0 ? "#60a5fa" : "#a78bfa",
            background: i % 2 === 0 ? "rgba(59,130,246,0.08)" : "rgba(139,92,246,0.08)",
          }}
        >
          {skill}
        </motion.span>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <section className="py-24 md:py-32 px-4 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="mt-4 text-muted-foreground font-mono text-sm max-w-2xl mx-auto">
            INTERACTIVE SKILL MATRIX
          </p>
        </motion.div>

        <div className="h-[500px] w-full bg-card/20 rounded-2xl border border-border/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80 pointer-events-none z-10" />
          <WebGLConditional fallback={<SkillFallback />}>
            <Suspense fallback={<SkillFallback />}>
              <SkillCloud3D />
            </Suspense>
          </WebGLConditional>
          <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-muted-foreground font-mono z-20 pointer-events-none">
            DRAG TO ROTATE
          </div>
        </div>
      </div>
    </section>
  );
}
