import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';
import { HeroObject } from './HeroObject';

/**
 * Self-contained 3D hero scene. Default-exported so it can be `React.lazy`'d —
 * the whole three.js + R3F payload only downloads when the hero mounts on
 * capable, motion-friendly devices.
 *
 * A studio environment is built from Lightformers (no external HDR fetch),
 * giving the metallic knot realistic gold reflections. DPR is capped and
 * AdaptiveDpr scales it down under load to protect the frame rate.
 */
export default function HeroExperience({ reduced = false }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="!absolute inset-0"
    >
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />

      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} color="#fff3d0" />
      <pointLight position={[-6, -3, -4]} intensity={40} color="#c9a227" />

      <HeroObject reduced={reduced} />

      {!reduced && (
        <Sparkles
          count={60}
          scale={[10, 6, 4]}
          size={2.2}
          speed={0.35}
          opacity={0.6}
          color="#f5d67b"
        />
      )}

      {/* Custom studio env for reflections — no network assets required */}
      <Environment resolution={256} frames={reduced ? 1 : Infinity}>
        <group rotation={[0, 0, 1]}>
          <Lightformer
            form="ring"
            intensity={2}
            color="#f5d67b"
            position={[0, 3, 4]}
            scale={4}
          />
          <Lightformer
            form="circle"
            intensity={1.4}
            color="#ffffff"
            position={[-4, 1, 2]}
            scale={3}
          />
          <Lightformer
            form="rect"
            intensity={1}
            color="#7c6114"
            position={[4, -2, 2]}
            scale={[5, 3, 1]}
          />
        </group>
      </Environment>
    </Canvas>
  );
}
