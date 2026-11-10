import { Environment, Lightformer } from "@react-three/drei";

/**
 * Product-photography lighting: a large overhead softbox, two tall strip lights for crisp edge highlights on
 * metal, a soft front fill and a rim ring behind. The reflections are baked once from these local shapes,
 * so no HDR file is downloaded.
 */
export function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[4, 7, 5]} intensity={1.5} />
      <directionalLight position={[-5, 3, -4]} intensity={0.6} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 6, 1]} scale={[10, 6, 1]} />
        <Lightformer form="rect" intensity={5} position={[-6, 1, 1]} scale={[2.5, 9, 1]} />
        <Lightformer form="rect" intensity={4} position={[6, 1, 1]} scale={[2.5, 9, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[0, 0, 7]} scale={[9, 3, 1]} />
        <Lightformer form="ring" intensity={2.5} position={[0, 2, -7]} scale={5} />
      </Environment>
    </>
  );
}
