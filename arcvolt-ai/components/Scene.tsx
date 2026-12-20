"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
function Globe({ light }: { light: boolean }) {
  const g = useRef<THREE.Group>(null);
  const { pts, lines } = useMemo(() => {
    const n = light ? 150 : 360, reach = light ? 0.95 : 0.55;
    const v: THREE.Vector3[] = [], p: number[] = [], l: number[] = [];
    for (let i = 0; i < n; i++) { const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.399963; const q = new THREE.Vector3(Math.cos(t) * r, y, Math.sin(t) * r).multiplyScalar(2); v.push(q); p.push(q.x, q.y, q.z); }
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (v[i].distanceTo(v[j]) < reach) l.push(v[i].x, v[i].y, v[i].z, v[j].x, v[j].y, v[j].z);
    return { pts: new Float32Array(p), lines: new Float32Array(l) };
  }, [light]);
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += dt * 0.15; });
  return (
    <group ref={g}>
      <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[pts, 3]} /></bufferGeometry><pointsMaterial size={light ? 0.09 : 0.06} color="#4c9aff" sizeAttenuation /></points>
      <lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[lines, 3]} /></bufferGeometry><lineBasicMaterial color="#4c9aff" transparent opacity={0.3} /></lineSegments>
      <mesh><icosahedronGeometry args={[1.1, 1]} /><meshBasicMaterial color="#2ea043" wireframe /></mesh>
    </group>
  );
}
export default function Scene({ light = false }: { light?: boolean }) {
  return (
    <Canvas dpr={light ? [1, 1.5] : [1, 2]} camera={{ position: [0, 0, light ? 7 : 6.5], fov: 40 }} gl={{ alpha: true, antialias: !light }}>
      <Globe light={light} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}