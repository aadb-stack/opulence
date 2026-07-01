import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { MathUtils } from 'three';

/**
 * The centerpiece: a faceted gold torus-knot that idles with a gentle float and
 * subtly steers toward the pointer. Metalness + the studio Lightformers give it
 * a polished, jewellery-like sheen without loading any external HDR.
 */
export function HeroObject({ reduced = false }) {
  const group = useRef();
  const mesh = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;
    // Constant slow spin (skipped under reduced motion)
    if (!reduced) {
      mesh.current.rotation.y += delta * 0.25;
      mesh.current.rotation.z += delta * 0.05;
    }
    // Ease the whole group toward the pointer for a parallax tilt
    const { x, y } = state.pointer;
    group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, x * 0.4, 0.05);
    group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, -y * 0.3, 0.05);
  });

  return (
    <group ref={group}>
      <Float
        speed={reduced ? 0 : 1.4}
        rotationIntensity={reduced ? 0 : 0.4}
        floatIntensity={reduced ? 0 : 0.9}
      >
        <mesh ref={mesh} castShadow receiveShadow scale={1.35}>
          <torusKnotGeometry args={[1, 0.32, 220, 32]} />
          <meshStandardMaterial
            color="#C9A227"
            metalness={1}
            roughness={0.22}
            emissive="#3a2c08"
            emissiveIntensity={0.35}
          />
        </mesh>
      </Float>
    </group>
  );
}
