import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { Color, Object3D, type Group, type InstancedMesh } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { formatClock, getCountdown } from "@/lib/countdown";
import { lerp, sampleKeyframes, type Keyframe } from "@/lib/scroll-math";
import type { SceneProps } from "../types";
import { fitCamera } from "../fit-camera";
import { usePagePointer } from "../use-page-pointer";
import { GLYPH_ROWS, layoutLine, lineWidth } from "./dot-font";

const WORD_Y = 4.2;
const CLOCK_Y = -4.6;
const CLOCK_SCALE = 0.55;
const LIVE_TEXT = "LIVE NOW";
const WAVE_KEYFRAMES: readonly Keyframe[] = [
  [0, 0],
  [0.5, 1],
  [1, 0.3],
];
const SCATTER_KEYFRAMES: readonly Keyframe[] = [
  [0, 0],
  [0.5, 0],
  [1, 1],
];

interface Cell {
  x: number;
  y: number;
  scale: number;
  /** Index into the clock string, or -1 for the word line. */
  clockIndex: number;
  scatter: [number, number, number];
}

/** Text for the clock line; ticks once a second. Capture mode leaves it empty so posters never show a stale time. */
function useClockText(target: string | undefined, capture: boolean) {
  const read = () => {
    if (capture || !target) return "";
    const state = getCountdown(new Date(target), new Date());
    return state.status === "live" ? LIVE_TEXT : formatClock(state.parts);
  };
  const [text, setText] = useState(read);
  useEffect(() => {
    if (capture || !target) return;
    const id = window.setInterval(() => setText(read), 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `read` only depends on these two values
  }, [target, capture]);
  return text;
}

/** Deterministic pseudo-random unit vector per cell, so scatter looks the same on every visit and in posters. */
function scatterDirection(seed: number): [number, number, number] {
  const a = Math.sin(seed * 12.9898) * 43758.5453;
  const b = Math.sin(seed * 78.233) * 12543.123;
  const theta = (a - Math.floor(a)) * Math.PI * 2;
  const z = (b - Math.floor(b)) * 2 - 1;
  const r = Math.sqrt(1 - z * z);
  return [r * Math.cos(theta), r * Math.sin(theta), z];
}

export function TypeScene({ progress, palette, capture, word, countdownTarget }: SceneProps & { word: string; countdownTarget?: string }) {
  const group = useRef<Group>(null);
  const mesh = useRef<InstancedMesh>(null);
  const pointer = usePagePointer();
  const clock = useClockText(countdownTarget, capture);
  // The clock keeps a fixed character count (except when days gain a digit), so cells are laid out from a template.
  const clockTemplate = clock.replace(/[0-9]/g, "8");

  const cells = useMemo<Cell[]>(() => {
    // Without a clock line (capture mode) the word sits in the middle of the frame.
    const wordY = clockTemplate ? WORD_Y : 0;
    const wordCells = layoutLine(word).map((dot, i) => ({ x: dot.x, y: dot.y + wordY, scale: 1, clockIndex: -1, scatter: scatterDirection(i + 1) }));
    const clockDots = layoutLine(clockTemplate);
    const clockCells = clockDots.map((dot, i) => ({
      x: dot.x * CLOCK_SCALE,
      y: dot.y * CLOCK_SCALE + CLOCK_Y,
      scale: CLOCK_SCALE,
      clockIndex: i,
      scatter: scatterDirection(i + 1000),
    }));
    return [...wordCells, ...clockCells];
  }, [word, clockTemplate]);

  const lit = useMemo(() => {
    const wordLit = layoutLine(word).map((dot) => dot.lit);
    const clockLit = layoutLine(clock).map((dot) => dot.lit);
    return cells.map((cell, i) => (cell.clockIndex < 0 ? wordLit[i]! : (clockLit[cell.clockIndex] ?? false)));
  }, [cells, word, clock]);

  // Per-cell brightness, eased toward `lit` each frame so digits fade as they change.
  const glow = useMemo(() => new Float32Array(cells.length), [cells.length]);

  const geometry = useMemo(() => new RoundedBoxGeometry(0.82, 0.82, 0.82, 2, 0.16), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const dummy = useMemo(() => new Object3D(), []);
  const colors = useMemo(() => ({ on: new Color(palette.primary), off: new Color(palette.neutral), mix: new Color() }), [palette]);

  const width = Math.max(lineWidth(word), lineWidth(clockTemplate) * CLOCK_SCALE);
  const height = clockTemplate ? WORD_Y - CLOCK_Y + GLYPH_ROWS : GLYPH_ROWS;

  useFrame((state, delta) => {
    const instanced = mesh.current;
    if (!instanced) return;
    const p = progress.value;
    const time = capture ? 0 : state.clock.elapsedTime;
    const wave = sampleKeyframes(WAVE_KEYFRAMES, p);
    const scatter = sampleKeyframes(SCATTER_KEYFRAMES, p);
    const fade = capture ? 1 : Math.min(1, delta * 10);

    cells.forEach((cell, i) => {
      const g = (glow[i] = lerp(glow[i] ?? 0, lit[i] ? 1 : 0, fade));
      const ripple = Math.sin(cell.x * 0.35 + cell.y * 0.2 - time * 2 - p * 8) * wave * 1.6;
      const [sx, sy, sz] = cell.scatter;
      dummy.position.set(cell.x + sx * scatter * 22, cell.y + sy * scatter * 16, ripple + sz * scatter * 18);
      dummy.rotation.set(scatter * sx * 3, scatter * sy * 3, 0);
      dummy.scale.setScalar(cell.scale * lerp(0.32, 1, g));
      dummy.updateMatrix();
      instanced.setMatrixAt(i, dummy.matrix);
      instanced.setColorAt(i, colors.mix.copy(colors.off).lerp(colors.on, g));
    });
    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;

    if (group.current) {
      group.current.rotation.y = lerp(group.current.rotation.y, -0.12 + p * 0.4 + (capture ? 0 : pointer.current.x * 0.2), capture ? 1 : 0.08);
      group.current.rotation.x = lerp(group.current.rotation.x, 0.1 + (capture ? 0 : -pointer.current.y * 0.12), capture ? 1 : 0.08);
    }
    fitCamera(state, width, height, { margin: 1.25 });
  });

  return (
    <group ref={group}>
      <instancedMesh key={cells.length} ref={mesh} args={[geometry, undefined, cells.length]}>
        <meshStandardMaterial roughness={0.35} metalness={0.15} />
      </instancedMesh>
    </group>
  );
}
