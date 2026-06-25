import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const PLANETS = [
  { name: "Vue.js",      color: "#42B883", orbitR: 2.2,  size: 0.28, speed: 0.90, startAngle: 0.0 },
  { name: "JavaScript",  color: "#F7DF1E", orbitR: 3.1,  size: 0.26, speed: 0.70, startAngle: 1.2 },
  { name: "HTML5",       color: "#E34F26", orbitR: 4.0,  size: 0.24, speed: 0.55, startAngle: 2.5 },
  { name: "Bootstrap",   color: "#A855F7", orbitR: 5.0,  size: 0.22, speed: 0.42, startAngle: 0.8 },
  { name: "PHP",         color: "#818CF8", orbitR: 6.0,  size: 0.22, speed: 0.33, startAngle: 3.8 },
  { name: "Laravel",     color: "#FF2D20", orbitR: 7.0,  size: 0.24, speed: 0.26, startAngle: 1.7 },
  { name: "MySQL",       color: "#4479A1", orbitR: 7.9,  size: 0.22, speed: 0.20, startAngle: 4.9 },
  { name: "Git",         color: "#F05032", orbitR: 8.7,  size: 0.20, speed: 0.15, startAngle: 2.1 },
  { name: "GitHub",      color: "#C084FC", orbitR: 9.5,  size: 0.20, speed: 0.12, startAngle: 0.4 },
  { name: "Postman",     color: "#FF6C37", orbitR: 10.2, size: 0.18, speed: 0.09, startAngle: 3.3 },
];

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function OrbitRing({ radius }: { radius: number }) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    return pts;
  }, [radius]);

  const geometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(points),
    [points]
  );

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#334155" transparent opacity={0.35} />
    </line>
  );
}

function Sun() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.3;
  });

  return (
    <group>
      <pointLight color="#FFF4C2" intensity={6} distance={30} decay={1.5} />
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.75, 32, 32]} />
        <meshStandardMaterial
          color="#FFA500"
          emissive="#FF6B00"
          emissiveIntensity={2.5}
          roughness={0.4}
          metalness={0}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshStandardMaterial color="#FF8C00" transparent opacity={0.08} side={THREE.BackSide} />
      </mesh>
      <Html center style={{ pointerEvents: "none", userSelect: "none" }}>
        <div style={{
          marginTop: "70px",
          color: "#FFA500",
          fontSize: "10px",
          fontFamily: "monospace",
          fontWeight: "bold",
          whiteSpace: "nowrap",
          textShadow: "0 0 8px rgba(255,165,0,0.8)",
          opacity: 0.9,
        }}>
          SKILLS
        </div>
      </Html>
    </group>
  );
}

function Planet({ name, color, orbitR, size, speed, startAngle }: typeof PLANETS[0]) {
  const groupRef = useRef<THREE.Group>(null);
  const angle    = useRef(startAngle);

  useFrame((_, delta) => {
    angle.current += delta * speed;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angle.current) * orbitR;
      groupRef.current.position.z = Math.sin(angle.current) * orbitR;
      groupRef.current.rotation.y += delta * 0.8;
    }
  });

  return (
    <>
      <OrbitRing radius={orbitR} />
      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[size, 24, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            roughness={0.5}
            metalness={0.15}
          />
        </mesh>
        <Html center style={{ pointerEvents: "none", userSelect: "none" }} distanceFactor={12}>
          <div style={{
            backgroundColor: "rgba(15,23,42,0.85)",
            border: `1px solid ${color}55`,
            borderRadius: "6px",
            padding: "2px 6px",
            color: color,
            fontSize: "9px",
            fontFamily: "monospace",
            fontWeight: "bold",
            whiteSpace: "nowrap",
            backdropFilter: "blur(4px)",
            marginTop: "22px",
            boxShadow: `0 0 10px ${color}33`,
          }}>
            {name}
          </div>
        </Html>
      </group>
    </>
  );
}

function SceneContent() {
  const { size } = useThree();
  const scale = size.width < 600 ? 0.55 : 1;

  return (
    <group scale={scale}>
      <ambientLight intensity={0.4} />
      <Sun />
      {PLANETS.map((p) => (
        <Planet key={p.name} {...p} />
      ))}
    </group>
  );
}

function CSSFallback() {
  return (
    <div className="w-full flex flex-wrap justify-center items-center gap-3 py-10">
      {PLANETS.map((p) => (
        <div
          key={p.name}
          className="flex items-center gap-2 px-4 py-2 rounded-full border"
          style={{ borderColor: p.color + "55", background: p.color + "11" }}
        >
          <div className="w-3 h-3 rounded-full" style={{ background: p.color }} />
          <span className="text-sm font-mono font-bold" style={{ color: p.color }}>
            {p.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export function SolarSystem() {
  const [webglOk, setWebglOk] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  if (webglOk === null) {
    return <div className="w-full h-40" />;
  }

  if (!webglOk) {
    return <CSSFallback />;
  }

  return (
    <div className="w-full" style={{ height: "min(520px, 55vw + 120px)" }}>
      <Canvas
        camera={{ position: [0, 14, 0], fov: 55, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        }}
      >
        <SceneContent />
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={5}
          maxDistance={28}
          maxPolarAngle={Math.PI / 2.1}
          minPolarAngle={0.1}
          autoRotate
          autoRotateSpeed={0.4}
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}
