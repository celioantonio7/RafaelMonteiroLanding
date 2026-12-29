import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { useInView } from "framer-motion";
import * as THREE from "three";

type StatueMotion = {
  pointer: THREE.Vector2;
  reduced: boolean;
};

function Model({ motion, onReady }: { motion: RefObject<StatueMotion>; onReady: () => void }) {
  const { scene } = useGLTF(`${import.meta.env.BASE_URL}estatua-hero.glb`, `${import.meta.env.BASE_URL}draco/`);
  const model = useMemo(() => scene.clone(true), [scene]);
  const group = useRef<THREE.Group>(null);
  const viewport = useThree((state) => state.viewport);
  const isNarrow = viewport.aspect < 0.8;
  const framing = useMemo(() => {
    model.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(model, true);
    return {
      center: box.getCenter(new THREE.Vector3()).negate(),
      scale: 8.0 / box.getSize(new THREE.Vector3()).y,
    };
  }, [model]);

  useEffect(() => { onReady(); }, [onReady]);

  useEffect(() => {
    const silver = new THREE.MeshStandardMaterial({ color: "#e7e7e5", metalness: 0.85, roughness: 0.3 });
    const gold = new THREE.MeshStandardMaterial({ color: "#c5b38c", metalness: 0.9, roughness: 0.25 });
    model.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const accent = /sword|espada|blade|scale|balanca|peso|blind|faixa|mask|hair|cabelo|rope|corda|fio/i.test(child.name);
      child.material = accent ? gold : silver;
      child.matrixAutoUpdate = false;
      child.updateMatrix();
    });
    return () => { silver.dispose(); gold.dispose(); };
  }, [model]);

  useFrame((_, delta) => {
    if (!group.current || !motion.current) return;
    const { pointer, reduced } = motion.current;
    const targetY = reduced ? 0 : pointer.x * 0.2;
    const targetX = reduced ? 0 : -pointer.y * 0.08;
    const smoothing = reduced ? 1 : 1 - Math.exp(-delta * 5);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, smoothing);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, smoothing);
  });

  return (
    <group name="justice-statue" ref={group} position={[isNarrow ? 0.42 : 0, -0.78, 0]} scale={framing.scale * (isNarrow ? 1.05 : 1)} rotation={[0, 0, 0]} dispose={null}>
      <group position={framing.center}><primitive object={model} /></group>
    </group>
  );
}


export default function JusticeStatue() {
  const [mount3D, setMount3D] = useState(false);
  const [ready, setReady] = useState(false);
  const [dpr, setDpr] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const motion = useRef<StatueMotion>({ pointer: new THREE.Vector2(), reduced: false });
  const isInView = useInView(containerRef);

  useEffect(() => {
    // Start the real 3D scene after the hero copy has had a chance to paint.
    setDpr(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5));
    let idleId: number | undefined;
    const timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(() => setMount3D(true), { timeout: 1200 });
      else setMount3D(true);
    }, 700);
    return () => {
      window.clearTimeout(timer);
      if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => { motion.current.reduced = preference.matches; };
    const trackPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      motion.current.pointer.set((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
    };
    const resetPointer = () => motion.current.pointer.set(0, 0);
    const onPointerOut = (event: PointerEvent) => { if (!event.relatedTarget) resetPointer(); };
    updatePreference();
    window.addEventListener("blur", resetPointer);
    window.addEventListener("pointerout", onPointerOut);
    preference.addEventListener("change", updatePreference);
    window.addEventListener("pointermove", trackPointer, { passive: true });
    return () => {
      window.removeEventListener("blur", resetPointer);
      window.removeEventListener("pointerout", onPointerOut);
      preference.removeEventListener("change", updatePreference);
      window.removeEventListener("pointermove", trackPointer);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      {!ready && <div className="hero-statue-placeholder" aria-hidden="true">§</div>}
      {mount3D && (
        <Canvas frameloop={isInView ? "always" : "never"} camera={{ position: [0, 0, 10], fov: 45 }}
          dpr={dpr} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }} onCreated={({ gl }) => gl.setClearColor(0x000000, 0)} style={{ pointerEvents: "none" }}>
          <ambientLight intensity={0.7} />
          <spotLight position={[6, 8, 10]} angle={0.5} penumbra={1} intensity={20} color="#ffffff" />
          <spotLight position={[-6, 3, -5]} angle={0.5} penumbra={1} intensity={15} color="#e6e9ed" />
          <directionalLight position={[-3, 2, 5]} intensity={2} color="#fff8ec" />
          <Suspense fallback={null}>
            <Model motion={motion} onReady={() => setReady(true)} />
            <Environment resolution={128}>
              <Lightformer intensity={4} color="#fff" position={[0, 5, -8]} scale={[12, 8, 1]} />
              <Lightformer intensity={3} color="#fff" position={[-5, 2, 3]} rotation={[0, Math.PI / 2, 0]} scale={[8, 10, 1]} />
              <Lightformer intensity={2} color="#fff8eb" position={[5, 1, 3]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 10, 1]} />
            </Environment>
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
