import { ContactShadows, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { ExtrudeGeometry, Shape, ShapeGeometry, type Group } from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { lerp } from "@/lib/scroll-math";
import { fitCamera } from "../fit-camera";
import type { ScenePalette, SceneProps } from "../types";
import { usePagePointer } from "../use-page-pointer";
import { BUD_PARTS, LID_OPEN_ANGLE, budPartPose, framing, rigAt, type BudPartId } from "./rig";

// Charging case: a stadium (pill) outline extruded upwards with rounded bevels, split into base and lid.
const HALF_STRAIGHT = 0.42;
const END_RADIUS = 0.36;
const BEVEL = 0.12;
const BASE_BOTTOM = -0.6;
const BASE_TOP = 0.24;
const LID_HEIGHT = 0.36;
/** Distance from the case centre to its back edge, where the hinge sits. */
const HINGE_Z = END_RADIUS + BEVEL * 0.85;
const SEATED_Y = BASE_TOP + 0.06;
const SEAT_X = 0.36;

function stadium(halfStraight: number, radius: number) {
  const shape = new Shape();
  shape.moveTo(-halfStraight, -radius);
  shape.lineTo(halfStraight, -radius);
  shape.absarc(halfStraight, 0, radius, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(-halfStraight, radius);
  shape.absarc(-halfStraight, 0, radius, Math.PI / 2, (Math.PI * 3) / 2, false);
  return shape;
}

/** A rounded pebble slab of the given height, its bottom at y = 0. */
function pebble(height: number) {
  const depth = height - BEVEL * 2;
  const geometry = new ExtrudeGeometry(stadium(HALF_STRAIGHT, END_RADIUS), {
    depth,
    bevelEnabled: true,
    bevelThickness: BEVEL,
    bevelSize: BEVEL * 0.85,
    bevelSegments: 10,
    curveSegments: 48,
  });
  // Extrusion runs along +Z; stand it up so it runs along +Y.
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, BEVEL, 0);
  // Extrude normals are faceted per bevel step; welding the vertices gives one smooth, glazed surface.
  const smooth = mergeVertices(geometry.deleteAttribute("uv"), 1e-4);
  smooth.computeVertexNormals();
  geometry.dispose();
  return smooth;
}

function useCaseGeometry() {
  const geometry = useMemo(
    () => ({
      base: pebble(BASE_TOP - BASE_BOTTOM),
      lid: pebble(LID_HEIGHT),
      liner: new ShapeGeometry(stadium(HALF_STRAIGHT, END_RADIUS - 0.04), 48),
    }),
    [],
  );
  useEffect(() => () => Object.values(geometry).forEach((g) => g.dispose()), [geometry]);
  return geometry;
}

function Ceramic({ color }: { color: string }) {
  return <meshPhysicalMaterial color={color} roughness={0.2} clearcoat={1} clearcoatRoughness={0.06} />;
}

/** One earbud, modelled around the centre of its head. `side` is -1 for left, 1 for right. */
function Earbud({ side, palette, register }: { side: 1 | -1; palette: ScenePalette; register?: (id: BudPartId, node: Group | null) => void }) {
  const part = (id: BudPartId, children: ReactNode) => <group ref={(node) => register?.(id, node)}>{children}</group>;
  return (
    <group>
      {/* Head shell. */}
      <mesh scale={[0.27, 0.25, 0.23]}>
        <sphereGeometry args={[1, 64, 48]} />
        <Ceramic color={palette.neutral} />
      </mesh>
      {/* Brushed-metal touch pad on the outer face, slightly proud of the shell. */}
      <mesh position={[side * 0.262, 0.03, 0]} rotation-y={(side * Math.PI) / 2} scale={[1, 0.82, 1]}>
        <circleGeometry args={[0.1, 48]} />
        <meshStandardMaterial color="#c9cbd0" metalness={1} roughness={0.32} />
      </mesh>
      <mesh position={[side * 0.2635, 0.03, 0]} rotation-y={(side * Math.PI) / 2} scale={[1, 0.82, 1]}>
        <ringGeometry args={[0.1, 0.108, 48]} />
        <meshStandardMaterial color={palette.primary} metalness={0.6} roughness={0.35} />
      </mesh>
      {part(
        "tip",
        <mesh position={[-side * 0.2, 0.02, 0.06]} rotation-z={(side * Math.PI) / 2} scale={[1, 0.75, 1]}>
          <sphereGeometry args={[0.13, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshPhysicalMaterial color="#e2e2e5" roughness={0.75} sheen={0.5} sheenRoughness={0.6} />
        </mesh>,
      )}
      {part(
        "driver",
        <group>
          <mesh rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.15, 0.15, 0.035, 48]} />
            <meshStandardMaterial color="#d6d8dd" metalness={1} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <circleGeometry args={[0.12, 48]} />
            <meshStandardMaterial color="#2a2b31" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.021]} rotation-x={0}>
            <ringGeometry args={[0.05, 0.065, 48]} />
            <meshStandardMaterial color={palette.primary} emissive={palette.primary} emissiveIntensity={0.6} />
          </mesh>
        </group>,
      )}
      {part(
        "board",
        <group>
          <RoundedBox args={[0.28, 0.028, 0.18]} radius={0.012} smoothness={2}>
            <meshStandardMaterial color="#123b2c" roughness={0.5} />
          </RoundedBox>
          <mesh position={[0.03, 0.022, 0]}>
            <boxGeometry args={[0.09, 0.018, 0.09]} />
            <meshPhysicalMaterial color="#141518" roughness={0.3} clearcoat={0.8} />
          </mesh>
          <mesh position={[-0.08, 0.02, 0.04]}>
            <boxGeometry args={[0.05, 0.014, 0.04]} />
            <meshStandardMaterial color="#c9a54a" metalness={1} roughness={0.3} />
          </mesh>
        </group>,
      )}
      {part(
        "battery",
        <group>
          <mesh>
            <cylinderGeometry args={[0.09, 0.09, 0.1, 48]} />
            <meshStandardMaterial color="#c8cbd1" metalness={1} roughness={0.28} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.0905, 0.0905, 0.035, 48]} />
            <meshStandardMaterial color={palette.primary} roughness={0.45} />
          </mesh>
        </group>,
      )}
      {part(
        "stem",
        <group position={[side * 0.04, -0.33, 0.02]} rotation-z={side * 0.12}>
          <mesh>
            <capsuleGeometry args={[0.068, 0.36, 12, 32]} />
            <Ceramic color={palette.neutral} />
          </mesh>
          <mesh position={[0, -0.215, 0]} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.058, 0.011, 12, 40]} />
            <meshStandardMaterial color="#d8c08a" metalness={1} roughness={0.25} />
          </mesh>
        </group>,
      )}
    </group>
  );
}

export function HardwareScene({ progress, palette, capture }: SceneProps) {
  const root = useRef<Group>(null);
  const lid = useRef<Group>(null);
  const buds = useRef<(Group | null)[]>([]);
  const parts = useRef<Partial<Record<BudPartId, Group>>>({});
  const pointer = usePagePointer();
  const geometry = useCaseGeometry();
  const register = (id: BudPartId, node: Group | null) => {
    if (node) parts.current[id] = node;
  };

  useFrame((state) => {
    const rig = rigAt(progress.value);
    const time = capture ? 0 : state.clock.elapsedTime;

    lid.current?.rotation.set(-rig.lid * LID_OPEN_ANGLE, 0, 0);

    buds.current.forEach((bud, index) => {
      if (!bud) return;
      const side = index === 0 ? -1 : 1;
      const float = Math.sin(time * 1.2 + index * 1.7) * 0.03 * rig.lift;
      // Once out of the case the buds grow and come forward, so their detail reads at the same size as the case.
      bud.position.set(lerp(side * SEAT_X, side * 0.88, rig.lift), lerp(SEATED_Y, BASE_TOP + 1.15, rig.lift) + float, lerp(0, 0.75, rig.lift));
      bud.scale.setScalar(lerp(1, 1.55, rig.lift));
      bud.rotation.set(lerp(0, 0.15, rig.lift), lerp(0, -side * 0.55, rig.lift), lerp(side * 0.1, side * 0.35, rig.lift));
    });

    for (const part of BUD_PARTS) {
      const node = parts.current[part.id];
      if (!node) continue;
      const pose = budPartPose(part, rig.explode);
      node.position.set(...pose.position);
      node.rotation.set(...pose.rotation);
    }

    if (root.current) {
      root.current.rotation.y = rig.rotation + (capture ? 0 : Math.sin(time * 0.35) * 0.05 + pointer.current.x * 0.22);
      root.current.rotation.x = capture ? 0 : -pointer.current.y * 0.06;
    }

    const frame = framing(rig.lift, rig.explode);
    fitCamera(state, frame.width, frame.height, { margin: 1.22, elevation: 0.38, targetY: frame.targetY });
  });

  return (
    <>
      <group ref={root}>
        <mesh geometry={geometry.base} position={[0, BASE_BOTTOM, 0]}>
          <Ceramic color={palette.neutral} />
        </mesh>
        {/* Inner tray with the two charging cradles. */}
        <mesh geometry={geometry.liner} position={[0, BASE_TOP + 0.002, 0]} rotation-x={-Math.PI / 2}>
          <meshStandardMaterial color="#e4e3df" roughness={0.6} />
        </mesh>
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * SEAT_X, BASE_TOP + 0.004, 0]} rotation-x={-Math.PI / 2} scale={[1, 0.85, 1]}>
            <circleGeometry args={[0.22, 48]} />
            <meshStandardMaterial color="#26272c" roughness={0.8} />
          </mesh>
        ))}
        {/* Status light on the front. */}
        <mesh position={[0, -0.12, END_RADIUS + BEVEL * 0.85 - 0.004]} scale={[1.8, 1, 0.6]}>
          <sphereGeometry args={[0.024, 24, 16]} />
          <meshStandardMaterial color={palette.primary} emissive={palette.primary} emissiveIntensity={2.4} toneMapped={false} />
        </mesh>

        <group ref={lid} position={[0, BASE_TOP, -HINGE_Z]}>
          <mesh geometry={geometry.lid} position={[0, 0, HINGE_Z]}>
            <Ceramic color={palette.neutral} />
          </mesh>
          <mesh geometry={geometry.liner} position={[0, -0.002, HINGE_Z]} rotation-x={Math.PI / 2}>
            <meshStandardMaterial color="#e4e3df" roughness={0.6} />
          </mesh>
        </group>

        {[-1, 1].map((side, index) => (
          <group key={side} ref={(node) => void (buds.current[index] = node)}>
            <Earbud side={side as 1 | -1} palette={palette} register={side === 1 ? register : undefined} />
          </group>
        ))}
      </group>
      <ContactShadows position={[0, BASE_BOTTOM - 0.005, 0]} scale={7} blur={2.6} far={3} opacity={0.5} resolution={512} color="#1c1712" />
    </>
  );
}
