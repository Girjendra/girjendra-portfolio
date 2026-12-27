import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Text } from "@react-three/drei";
import * as THREE from "three";

function Monitor() {
  return (
    <group position={[0, 0.15, 0]}>
      <mesh castShadow position={[0, 0.9, 0]}>
        <boxGeometry args={[2.35, 1.55, 0.12]} />
        <meshStandardMaterial color="#101d35" metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.9, 0.071]}>
        <planeGeometry args={[2.17, 1.36]} />
        <meshBasicMaterial color="#071426" />
      </mesh>
      {/* Native 3D screen UI: rendered directly in WebGL for reliable visibility */}
      <mesh position={[0, 0.9, 0.073]}>
        <planeGeometry args={[2.17, 1.36]} />
        <meshBasicMaterial color="#07172b" />
      </mesh>
      <mesh position={[0, 1.51, 0.078]}>
        <planeGeometry args={[2.12, 0.012]} />
        <meshBasicMaterial color="#17344e" />
      </mesh>
      {["#ff6b8a", "#ffc66d", "#58e0c1"].map((color, i) => (
        <mesh key={color} position={[-0.94 + i * 0.075, 1.56, 0.083]}>
          <circleGeometry args={[0.018, 20]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
      <Text sdfGlyphSize={128} position={[-0.69, 1.56, 0.084]} fontSize={0.052} color="#91a9c4" anchorX="left" anchorY="middle">
        girjendra.dev / workspace
      </Text>
      <Text sdfGlyphSize={128} position={[-0.94, 1.31, 0.084]} fontSize={0.066} color="#53dff4" anchorX="left" anchorY="middle">
        Hey, welcome!
      </Text>
      <Text sdfGlyphSize={128} position={[-0.94, 1.10, 0.084]} fontSize={0.075} color="#f1f5ff" anchorX="left" anchorY="middle">
        Ideas are meant to be built.
      </Text>
      <Text sdfGlyphSize={128} position={[-0.94, 0.91, 0.084]} fontSize={0.052} color="#a78bfa" anchorX="left" anchorY="middle">
        Curious mind. Developer mindset.
      </Text>
      <Text sdfGlyphSize={128} position={[-0.94, 0.73, 0.084]} fontSize={0.047} color="#9bb4ce" anchorX="left" anchorY="middle">
        Exploring AI · Building projects · Solving problems
      </Text>
      <Text sdfGlyphSize={128} position={[-0.94, 0.54, 0.084]} fontSize={0.049} color="#53dff4" anchorX="left" anchorY="middle">
        There's more in you than you've discovered.
      </Text>
      <mesh position={[0, 0.43, 0.082]}>
        <planeGeometry args={[1.85, 0.008]} />
        <meshBasicMaterial color="#23425d" />
      </mesh>
      <Text sdfGlyphSize={128} position={[-0.94, 0.30, 0.084]} fontSize={0.05} color="#55e3bf" anchorX="left" anchorY="middle">
        ● ALWAYS LEARNING
      </Text>
      <Text sdfGlyphSize={128} position={[0.94, 0.30, 0.084]} fontSize={0.043} color="#8298b4" anchorX="right" anchorY="middle">
        AI  /  CODE  /  CREATE
      </Text>
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[-0.91 + i * 0.165, 0.23, 0.084]}>
          <planeGeometry args={[0.13, 0.018]} />
          <meshBasicMaterial color={i < 9 ? (i % 3 === 0 ? "#9b8cff" : "#22c9e8") : "#24405c"} />
        </mesh>
      ))}
      <mesh position={[0, -0.02, 0]}>
        <boxGeometry args={[0.16, 0.48, 0.14]} />
        <meshStandardMaterial color="#243b5e" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.28, 0.02]}>
        <boxGeometry args={[0.85, 0.07, 0.48]} />
        <meshStandardMaterial color="#1b3151" metalness={0.75} roughness={0.3} />
      </mesh>
    </group>
  );
}

function FloatingPanel({ position, rotation = [0, 0, 0], title, accent = "#00d9ff" }) {
  return (
    <Float speed={1.15} rotationIntensity={0.12} floatIntensity={0.22}>
      <group position={position} rotation={rotation}>
        <mesh>
          <planeGeometry args={[1.05, 0.72]} />
          <meshBasicMaterial color="#102440" transparent opacity={0.92} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.27, 0.006]}>
          <planeGeometry args={[0.88, 0.018]} />
          <meshBasicMaterial color={accent} />
        </mesh>
        <Html transform position={[0, 0, 0.012]} distanceFactor={2.6} style={{ pointerEvents: "none" }}>
          <div className="float-panel">
            <span style={{ color: accent }}>▰ {title}</span>
            <i/><i/><i className="short"/>
          </div>
        </Html>
      </group>
    </Float>
  );
}

function Workspace() {
  const rig = useRef();
  useFrame(({ pointer }, delta) => {
    if (!rig.current) return;
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, pointer.x * 0.13, 3, delta);
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, -pointer.y * 0.07, 3, delta);
  });

  return (
    <group ref={rig}>
      <mesh receiveShadow position={[0, -0.45, 0]}>
        <boxGeometry args={[4.1, 0.16, 2.5]} />
        <meshStandardMaterial color="#10213b" metalness={0.55} roughness={0.35} />
      </mesh>
      <Monitor />
      <mesh position={[0, -0.31, 0.76]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[1.5, 0.08, 0.52]} />
        <meshStandardMaterial color="#152b49" metalness={0.7} roughness={0.32} />
      </mesh>
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[-0.57 + i * 0.28, -0.26, 0.76]}>
          <boxGeometry args={[0.19, 0.012, 0.29]} />
          <meshStandardMaterial color={i === 2 ? "#00c8ed" : "#385273"} emissive={i === 2 ? "#007b9c" : "#000000"} />
        </mesh>
      ))}
      <FloatingPanel position={[-1.62, 0.85, -0.12]} rotation={[0, 0.22, 0]} title="AI / ML" />
      <FloatingPanel position={[1.58, 0.68, -0.25]} rotation={[0, -0.22, 0]} title="SYSTEMS" accent="#9872ff" />
      <Float speed={1.7} rotationIntensity={0.6} floatIntensity={0.35}>
        <mesh position={[1.55, -0.12, 0.55]} rotation={[0.5, 0.7, 0.2]}>
          <icosahedronGeometry args={[0.24, 1]} />
          <meshStandardMaterial color="#7757ed" metalness={0.55} roughness={0.22} emissive="#26135f" />
        </mesh>
      </Float>
      <Float speed={1.35} rotationIntensity={0.5} floatIntensity={0.28}>
        <mesh position={[-1.55, -0.05, 0.5]} rotation={[0.2, 0.4, 0.3]}>
          <octahedronGeometry args={[0.2]} />
          <meshStandardMaterial color="#00c8ed" metalness={0.5} roughness={0.2} emissive="#004d68" />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  const host = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!host.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { rootMargin: "120px" });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={host} className="hero-scene" aria-label="Interactive 3D futuristic developer workspace">
      {isVisible && (
        <Canvas camera={{ position: [0, 1.15, 6.3], fov: 36 }} dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: "low-power" }}>
          <Suspense fallback={null}>
            <ambientLight intensity={1.15} />
            <directionalLight position={[3, 5, 4]} intensity={1.8} color="#b9eaff" />
            <pointLight position={[-3, 1.8, 1]} intensity={18} color="#00cfff" distance={6} />
            <pointLight position={[3, 1.5, -1]} intensity={16} color="#805cff" distance={6} />
            <Workspace />
          </Suspense>
        </Canvas>
      )}
      <div className="scene-caption"><span/> INTERACTIVE WORKSPACE <small>MOVE YOUR CURSOR TO EXPLORE</small></div>
    </div>
  );
}
