"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { roles, skillGroups } from "@/lib/content";
import { sceneState } from "@/lib/sceneState";

gsap.registerPlugin(ScrollTrigger);

const CLUSTER: Record<string, [number, number, number]> = {
  ai: [-2.3, 0.7, -28],
  web: [2.2, 1.05, -27.2],
  data: [0.15, -0.95, -29],
  lang: [-2.15, -0.7, -26.6],
  tools: [2.35, -0.55, -28.4],
};

const KEYS = [
  { t: 0, p: new THREE.Vector3(0.2, 0.28, 5.7), l: new THREE.Vector3(1.15, 0.05, 0) },
  { t: 0.34, p: new THREE.Vector3(1.4, 0.4, -9.4), l: new THREE.Vector3(0.1, 0.05, -14) },
  { t: 0.68, p: new THREE.Vector3(0.1, 0.85, -23.5), l: new THREE.Vector3(0, 0.15, -28) },
  { t: 1, p: new THREE.Vector3(0.05, 0.16, -37.5), l: new THREE.Vector3(0, 0.02, -42) },
];

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeLine(a: THREE.Vector3, b: THREE.Vector3, color: number, opacity: number) {
  const geom = new THREE.BufferGeometry().setFromPoints([a, b]);
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  return new THREE.Line(geom, mat);
}

function CameraRig() {
  const target = useRef(new THREE.Vector3(0.2, 0.28, 5.7));
  const look = useRef(new THREE.Vector3(1.15, 0.05, 0));
  const lookAt = useRef(new THREE.Vector3(1.15, 0.05, 0));

  useFrame((state, delta) => {
    const t = sceneState.reduced ? 0 : sceneState.t;
    let from = KEYS[0];
    let to = KEYS[KEYS.length - 1];
    for (let i = 0; i < KEYS.length - 1; i += 1) {
      if (t >= KEYS[i].t && t <= KEYS[i + 1].t) {
        from = KEYS[i];
        to = KEYS[i + 1];
        break;
      }
    }
    const span = Math.max(0.0001, to.t - from.t);
    const u = Math.min(1, Math.max(0, (t - from.t) / span));
    const eased = u * u * (3 - 2 * u);
    target.current.copy(from.p).lerp(to.p, eased);
    look.current.copy(from.l).lerp(to.l, eased);
    target.current.x += sceneState.mx * 0.28;
    target.current.y += -sceneState.my * 0.14;
    const lambda = sceneState.reduced ? 8 : 2.2;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, target.current.x, lambda, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, target.current.y, lambda, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, target.current.z, lambda, delta);
    lookAt.current.lerp(look.current, 1 - Math.pow(0.02, delta));
    state.camera.lookAt(lookAt.current);
  });

  return null;
}

function HeroField() {
  const lines = useMemo(() => {
    const rand = mulberry32(42);
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < 22; i += 1) {
      points.push(new THREE.Vector3(-0.2 + rand() * 4.1, -1.15 + rand() * 2.3, -1.5 + rand() * 2.2));
    }
    const segments: THREE.Line[] = [];
    for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        if (points[i].distanceTo(points[j]) < 1.12) {
          segments.push(makeLine(points[i], points[j], 0xe8923c, 0.32));
        }
      }
    }
    return { points, segments };
  }, []);
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current || sceneState.reduced) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.12;
  });

  return (
    <group ref={group}>
      {lines.segments.map((line, index) => (
        <primitive key={index} object={line} />
      ))}
      {lines.points.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[0.034, 12, 12]} />
          <meshStandardMaterial color="#f3d2aa" emissive="#e8923c" emissiveIntensity={0.85} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function Engine() {
  const group = useRef<THREE.Group>(null);
  const mats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);

  useFrame((_, delta) => {
    if (group.current && !sceneState.reduced) group.current.rotation.y += delta * 0.16;
    mats.current.forEach((mat, index) => {
      if (!mat) return;
      const hot = sceneState.role === roles[index]?.id;
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, hot ? 1.7 : 0.25, 0.12);
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, hot ? 0.82 : 0.36, 0.12);
    });
  });

  return (
    <group ref={group} position={[0.15, 0.1, -14]}>
      {roles.map((role, index) => {
        const y = (index - (roles.length - 1) / 2) * 0.42;
        const radius = 1.2 - index * 0.07;
        return (
          <mesh key={role.id} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[radius, radius, 0.065, 36]} />
            <meshStandardMaterial
              ref={(material) => {
                mats.current[index] = material;
              }}
              color="#f0c89a"
              emissive="#e8923c"
              emissiveIntensity={0.25}
              transparent
              opacity={0.36}
              roughness={0.28}
              metalness={0.35}
            />
          </mesh>
        );
      })}
    </group>
  );
}

type SkillNode = {
  id: string;
  group: string;
  position: THREE.Vector3;
  anchor: boolean;
};

function SkillsGraph() {
  const model = useMemo(() => {
    const nodes: SkillNode[] = [];
    for (const group of skillGroups) {
      const center = new THREE.Vector3(...CLUSTER[group.id]);
      nodes.push({ id: `${group.id}:anchor`, group: group.id, position: center, anchor: true });
      group.items.forEach((item, index) => {
        const angle = (index / group.items.length) * Math.PI * 2;
        nodes.push({
          id: `${group.id}:${item.id}`,
          group: group.id,
          anchor: false,
          position: new THREE.Vector3(
            center.x + Math.cos(angle) * 0.78,
            center.y + Math.sin(angle) * 0.5,
            center.z + Math.sin(angle * 2) * 0.16,
          ),
        });
      });
    }
    const lines: { line: THREE.Line; group: string }[] = [];
    const anchors = nodes.filter((node) => node.anchor);
    for (const node of nodes) {
      if (node.anchor) continue;
      const anchor = anchors.find((item) => item.group === node.group);
      if (!anchor) continue;
      lines.push({ line: makeLine(anchor.position, node.position, 0xe8923c, 0.28), group: node.group });
    }
    anchors.forEach((anchor, index) => {
      const next = anchors[(index + 1) % anchors.length];
      lines.push({ line: makeLine(anchor.position, next.position, 0xd5e6f7, 0.2), group: anchor.group });
    });
    return { nodes, lines };
  }, []);

  useFrame(() => {
    model.lines.forEach(({ line, group }) => {
      const mat = line.material as THREE.LineBasicMaterial;
      const hot = sceneState.category === group || Boolean(sceneState.skill?.startsWith(`${group}:`));
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, hot ? 0.9 : 0.22, 0.12);
    });
  });

  return (
    <group>
      {model.lines.map(({ line }, index) => (
        <primitive key={index} object={line} />
      ))}
      {model.nodes.map((node, index) => (
        <SkillSphere key={node.id} node={node} seed={index} />
      ))}
    </group>
  );
}

function SkillSphere({ node, seed }: { node: SkillNode; seed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    if (!ref.current || !mat.current) return;
    const hot =
      sceneState.skill === node.id ||
      (sceneState.category === node.group && (node.anchor || sceneState.skill?.startsWith(`${node.group}:`)));
    const drift = sceneState.reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.7 + seed) * 0.035;
    ref.current.position.set(node.position.x, node.position.y + drift, node.position.z);
    const scale = hot ? 1.7 : 1;
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, scale, 0.14));
    mat.current.emissiveIntensity = THREE.MathUtils.lerp(mat.current.emissiveIntensity, hot ? 2.5 : 0.4, 0.14);
  });

  return (
    <mesh ref={ref} position={node.position}>
      <sphereGeometry args={[node.anchor ? 0.08 : 0.04, 16, 16]} />
      <meshStandardMaterial ref={mat} color="#f6d7b4" emissive="#e8923c" emissiveIntensity={0.4} roughness={0.28} />
    </mesh>
  );
}

function ClosingOrbit() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current && !sceneState.reduced) group.current.rotation.y += delta * 0.1;
  });

  return (
    <group ref={group} position={[0, 0, -42]}>
      <mesh>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshStandardMaterial color="#ffd0a2" emissive="#e8923c" emissiveIntensity={1.7} roughness={0.32} />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <CameraRig />
      <ambientLight intensity={0.42} />
      <pointLight position={[2.2, 1.6, 4]} intensity={14} color="#ffb15a" distance={18} />
      <pointLight position={[-1.5, 1.2, -26]} intensity={10} color="#b9d4ff" distance={14} />
      <pointLight position={[0, 0.4, -40]} intensity={12} color="#e8923c" distance={9} />
      <HeroField />
      <Engine />
      <SkillsGraph />
      <ClosingOrbit />
    </>
  );
}

export default function World() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      sceneState.reduced = media.matches;
    };
    apply();
    media.addEventListener("change", apply);

    const onPointer = (event: PointerEvent) => {
      sceneState.mx = (event.clientX / window.innerWidth) * 2 - 1;
      sceneState.my = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer);

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.65,
      onUpdate: (self) => {
        sceneState.t = self.progress;
      },
    });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 500);

    return () => {
      media.removeEventListener("change", apply);
      window.removeEventListener("pointermove", onPointer);
      window.clearTimeout(refresh);
      trigger.kill();
    };
  }, []);

  return (
    <Canvas
      className="pointer-events-none !fixed inset-0 z-[1]"
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      camera={{ position: [0.2, 0.28, 5.7], fov: 42, near: 0.1, far: 90 }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <Scene />
    </Canvas>
  );
}
