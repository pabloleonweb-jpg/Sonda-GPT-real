import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { ScrollProgressProvider, useScrollProgressRef } from "./scroll-context";
import { getStationRanges, ROOM_TRAVEL, STATIONS } from "@/components/site/room-content";

const CYAN = "#38e1ff";
const BLUE = "#3b6bff";
const DEEP = "#070b18";

/** Distance travelled through the room across the full scroll. */
const TRAVEL = ROOM_TRAVEL;

/** How much denser the corridor gets for the longer journey (capped for perf). */
const DENSITY = Math.min(TRAVEL / 90, 1.8);

const RANGES = getStationRanges(STATIONS.filter((station) => station.id !== "contacto"));
/**
 * Places a waypoint a little ahead of where the camera sits when its card
 * is fully visible, so the object is approached and drifted past rather
 * than collided with as the card fades in and out.
 */
const landmarkZ = (id: string, ahead = 9) => {
  const r = RANGES.find((s) => s.id === id);
  return 8 - (r ? r.mid : 0.5) * TRAVEL - ahead;
};

function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.damp(current, target, lambda, dt);
}

function CameraRig() {
  const progress = useScrollProgressRef();
  const eased = useRef(0);

  useFrame((state, dt) => {
    eased.current = damp(eased.current, progress.current, 3.5, Math.min(dt, 0.1));
    const p = eased.current;
    const z = 8 - p * TRAVEL;
    const racing = p >= (RANGES.find((range) => range.id === "plan-1")?.start ?? 1);
    const sway = Math.sin(p * Math.PI * 5) * 1.4;
    const lift = Math.sin(p * Math.PI * 3.4) * 0.5;

    const { camera, pointer } = state;
    camera.position.set(
      damp(camera.position.x, (racing ? 0 : sway) + pointer.x * (racing ? 0.25 : 0.6), 4, Math.min(dt, 0.1)),
      damp(camera.position.y, (racing ? 0.9 : 0.4 + lift) - pointer.y * 0.3, 4, Math.min(dt, 0.1)),
      z,
    );
    camera.lookAt(racing ? 0 : sway * 0.3, racing ? -2.2 : 0.2, z - (racing ? 7.5 : 12));
  });
  return null;
}

/** Lightweight, procedural single-seater: no external 3D asset is required. */
function FormulaCar() {
  const group = useRef<THREE.Group>(null);
  const progress = useScrollProgressRef();
  const start = RANGES.find((range) => range.id === "plan-1")?.start ?? 1;
  useFrame((state, dt) => {
    if (!group.current) return;
    const visible = progress.current >= start - 0.02;
    group.current.visible = visible;
    if (!visible) return;
    const z = 8 - progress.current * TRAVEL - 6.5;
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, z, 8, Math.min(dt, 0.1));
    group.current.position.y = -2.85 + Math.sin(state.clock.elapsedTime * 12) * 0.025;
  });
  return (
    <group ref={group} position={[0, -2.85, -999]}>
      <mesh position={[0, 0.32, -0.2]}><boxGeometry args={[0.72, 0.38, 3.5]} /><meshStandardMaterial color={CYAN} metalness={0.8} roughness={0.22} emissive={CYAN} emissiveIntensity={0.18} /></mesh>
      <mesh position={[0, 0.62, -0.25]}><boxGeometry args={[0.42, 0.35, 2.1]} /><meshStandardMaterial color={"#d8f7ff"} metalness={0.9} roughness={0.15} /></mesh>
      <mesh position={[0, 0.52, -1.85]}><coneGeometry args={[0.42, 1.25, 12]} rotation={[Math.PI / 2, 0, 0]} /><meshStandardMaterial color={BLUE} metalness={0.8} roughness={0.22} /></mesh>
      {[-0.86, 0.86].map((x) => [-1.1, 1.15].map((z) => <mesh key={`${x}-${z}`} position={[x, 0, z]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.42, 0.42, 0.34, 16]} /><meshStandardMaterial color={"#05060a"} roughness={0.7} /></mesh>))}
      <mesh position={[0, 0.66, 1.5]}><boxGeometry args={[2.6, 0.13, 0.28]} /><meshStandardMaterial color={CYAN} metalness={0.9} roughness={0.16} emissive={CYAN} emissiveIntensity={0.22} /></mesh>
      <mesh position={[0, 0.1, -2.05]}><boxGeometry args={[2.9, 0.09, 0.22]} /><meshStandardMaterial color={BLUE} metalness={0.85} roughness={0.18} /></mesh>
      <pointLight color={CYAN} intensity={35} distance={18} position={[0, 0.6, 1.7]} />
    </group>
  );
}

/** Glowing structural ribs running down the corridor. */
function Corridor() {
  const ribs = useMemo(() => {
    const count = Math.ceil((TRAVEL + 30) / 4.2);
    return Array.from({ length: count }, (_, i) => 10 - i * 4.2);
  }, []);
  return (
    <group>
      {ribs.map((z, i) => (
        <group key={z} position={[0, 0, z]}>
          {/* left + right glowing pillars */}
          {[-7, 7].map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <boxGeometry args={[0.12, 9, 0.12]} />
              <meshBasicMaterial color={i % 3 === 0 ? CYAN : BLUE} toneMapped={false} />
            </mesh>
          ))}
          {/* ceiling arc bar */}
          <mesh position={[0, 4.5, 0]}>
            <boxGeometry args={[14, 0.08, 0.08]} />
            <meshBasicMaterial color={BLUE} toneMapped={false} opacity={0.5} transparent />
          </mesh>
          {/* wall light panels */}
          {[-6.9, 6.9].map((x) => (
            <mesh key={`p${x}`} position={[x, 0.6, -1.6]} rotation={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
              <planeGeometry args={[2.6, 1.4]} />
              <meshBasicMaterial
                color={CYAN}
                transparent
                opacity={0.12 + ((i * 7) % 5) * 0.03}
                side={THREE.DoubleSide}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Floor() {
  const length = TRAVEL + 130;
  const centerZ = 8 - TRAVEL / 2 - 30;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.4, centerZ]}>
        <planeGeometry args={[40, length]} />
        <meshStandardMaterial color={DEEP} metalness={0.9} roughness={0.25} />
      </mesh>
      <gridHelper args={[length, Math.round(length / 2), new THREE.Color(CYAN), new THREE.Color("#12306b")]} position={[0, -4.38, centerZ]} />
      <gridHelper args={[length, Math.round(length / 2), new THREE.Color(BLUE), new THREE.Color("#101b3d")]} position={[0, 5.2, centerZ]} />
    </group>
  );
}

/** Holographic documents drifting through the room. */
function Documents() {
  const group = useRef<THREE.Group>(null);
  const sheets = useMemo(
    () =>
      Array.from({ length: Math.round(46 * DENSITY) }, (_, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        return {
          pos: [
            side * (2.2 + Math.random() * 3.6),
            -2.6 + Math.random() * 6,
            8 - Math.random() * TRAVEL - 6,
          ] as [number, number, number],
          rot: [
            (Math.random() - 0.5) * 0.5,
            side * (0.4 + Math.random() * 0.6),
            (Math.random() - 0.5) * 0.35,
          ] as [number, number, number],
          scale: 0.7 + Math.random() * 0.8,
          speed: 0.25 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
        };
      }),
    [],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current?.children.forEach((child, i) => {
      const s = sheets[i];
      if (!s) return;
      child.position.y = s.pos[1] + Math.sin(t * s.speed + s.phase) * 0.45;
      child.rotation.z = s.rot[2] + Math.sin(t * s.speed * 0.6 + s.phase) * 0.08;
      child.rotation.y = s.rot[1] + Math.sin(t * 0.25 + s.phase) * 0.15;
    });
  });

  return (
    <group ref={group}>
      {sheets.map((s, i) => (
        <group key={i} position={s.pos} rotation={s.rot} scale={s.scale}>
          <mesh>
            <planeGeometry args={[1.15, 1.5]} />
            <meshBasicMaterial
              color={i % 5 === 0 ? CYAN : "#7fb0ff"}
              transparent
              opacity={0.14}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          {/* text lines on the sheet */}
          {[0.5, 0.28, 0.06, -0.16, -0.38].map((y, k) => (
            <mesh key={y} position={[k % 2 ? -0.12 : 0, y, 0.001]}>
              <planeGeometry args={[k === 0 ? 0.5 : 0.8 - k * 0.08, 0.05]} />
              <meshBasicMaterial
                color={k === 0 ? CYAN : "#cfe6ff"}
                transparent
                opacity={0.55}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

type LandmarkProps = {
  z: number;
  size?: number;
  color?: string;
  haloColor?: string;
  intensity?: number;
};

/** A pulsing wireframe data-orb — the recurring "waypoint" shape of the room. */
function Landmark({ z, size = 1.3, color = CYAN, haloColor = CYAN, intensity = 40 }: LandmarkProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.25;
      mesh.current.rotation.x = Math.sin(t * 0.2) * 0.2;
    }
    if (halo.current) {
      const s = 1 + Math.sin(t * 1.4) * 0.06;
      halo.current.scale.setScalar(s);
      halo.current.lookAt(state.camera.position);
    }
  });
  return (
    <group position={[0, 0.4, z]}>
      <mesh ref={halo}>
        <circleGeometry args={[size * 2.85, 64]} />
        <meshBasicMaterial color={haloColor} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[size, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.75} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[size * 0.64, 32, 32]} />
        <meshBasicMaterial color={BLUE} transparent opacity={0.35} toneMapped={false} />
      </mesh>
      <pointLight color={haloColor} intensity={intensity} distance={40} />
    </group>
  );
}

/** A ring of glowing nodes joined by faint lines — the "client network" waypoint. */
function ClientConstellation({ z, count = 8 }: { z: number; count?: number }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        return [Math.cos(a) * 3.6, Math.sin(a) * 2.1, 0] as [number, number, number];
      }),
    [count],
  );
  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pts: number[] = [];
    nodes.forEach((p, i) => {
      const next = nodes[(i + 1) % nodes.length];
      if (!next) return;
      pts.push(...p, ...next);
    });
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [nodes]);

  useFrame((state) => {
    if (group.current) group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
  });

  return (
    <group ref={group} position={[0, 0.4, z]}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color={CYAN} transparent opacity={0.25} />
      </lineSegments>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshBasicMaterial color={i % 2 === 0 ? CYAN : BLUE} toneMapped={false} />
        </mesh>
      ))}
      <pointLight color={CYAN} intensity={35} distance={30} />
    </group>
  );
}

/** Three tilted translucent panels — the "voices" waypoint for testimonials. */
function TestimonialTriad({ z }: { z: number }) {
  const group = useRef<THREE.Group>(null);
  const panels = useMemo(() => [-1, 0, 1].map((i) => ({ x: i * 2.6, rotY: -i * 0.32 })), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current?.children.forEach((child, i) => {
      child.position.y = Math.sin(t * 0.4 + i) * 0.2;
    });
  });

  return (
    <group ref={group} position={[0, 0.3, z]}>
      {panels.map((p, i) => (
        <mesh key={i} position={[p.x, 0, 0]} rotation={[0, p.rotY, 0]}>
          <planeGeometry args={[1.7, 2.2]} />
          <meshBasicMaterial
            color={i === 1 ? CYAN : "#7fb0ff"}
            transparent
            opacity={0.16}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
      <pointLight color={BLUE} intensity={30} distance={26} />
    </group>
  );
}

/** Three vertical crystals of varying height — the pricing tiers waypoint. */
function PricingCrystals({ z }: { z: number }) {
  const group = useRef<THREE.Group>(null);
  const crystals = useMemo(
    () => [
      { x: -3.2, size: 0.85, color: BLUE, y: -0.3 },
      { x: 0, size: 1.25, color: CYAN, y: 0.2 },
      { x: 3.2, size: 0.95, color: BLUE, y: -0.2 },
    ],
    [],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current?.children.forEach((child, i) => {
      child.rotation.y = t * (0.15 + i * 0.05);
    });
  });

  return (
    <group ref={group} position={[0, 0.4, z]}>
      {crystals.map((c, i) => (
        <mesh key={i} position={[c.x, c.y, 0]}>
          <icosahedronGeometry args={[c.size, 0]} />
          <meshBasicMaterial color={c.color} wireframe transparent opacity={i === 1 ? 0.85 : 0.5} toneMapped={false} />
        </mesh>
      ))}
      <pointLight color={CYAN} intensity={45} distance={30} position={[0, 0.2, 2]} />
    </group>
  );
}

function Dust() {
  const points = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const n = Math.round(700 * DENSITY);
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = 10 - Math.random() * (TRAVEL + 40);
    }
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);
  useFrame((state) => {
    if (points.current) points.current.rotation.y = state.clock.elapsedTime * 0.01;
  });
  return (
    <points ref={points} geometry={geo}>
      <pointsMaterial size={0.045} color={"#9fd8ff"} transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function TravellingLights() {
  const a = useRef<THREE.PointLight>(null);
  const b = useRef<THREE.PointLight>(null);
  const progress = useScrollProgressRef();
  useFrame((state) => {
    const z = 8 - progress.current * TRAVEL;
    const t = state.clock.elapsedTime;
    a.current?.position.set(Math.sin(t * 0.5) * 4, 3, z - 8);
    b.current?.position.set(Math.cos(t * 0.4) * 5, -2, z - 18);
  });
  return (
    <>
      <pointLight ref={a} color={CYAN} intensity={60} distance={30} />
      <pointLight ref={b} color={BLUE} intensity={50} distance={30} />
    </>
  );
}

export default function RoomScene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 62, position: [0, 0.4, 8], near: 0.1, far: 260 }}
    >
      <ScrollProgressProvider value={progress}>
        <color attach="background" args={["#04060f"]} />
        <fog attach="fog" args={["#04060f", 12, 60]} />
        <ambientLight intensity={0.35} color={"#4d7cff"} />
        <CameraRig />
        <Floor />
        <Corridor />
        <Documents />
        <Dust />

        {/* Waypoints along the journey, sharing the wireframe-orb aesthetic */}
        <Landmark z={landmarkZ("capacidades")} size={0.95} intensity={28} />
        <Landmark z={landmarkZ("cifras")} size={0.85} color={BLUE} haloColor={BLUE} intensity={26} />
        <Landmark z={landmarkZ("copiloto")} size={1.25} intensity={45} />
        <ClientConstellation z={landmarkZ("clientes")} />
        <TestimonialTriad z={landmarkZ("testimonios")} />
        <PricingCrystals z={landmarkZ("plan-2")} />
        <FormulaCar />

        {/* The core: the grand finale orb the visitor arrives at but never quite reaches */}
        <Landmark z={-TRAVEL - 6} size={2.1} intensity={90} />

        <TravellingLights />
      </ScrollProgressProvider>
    </Canvas>
  );
}
