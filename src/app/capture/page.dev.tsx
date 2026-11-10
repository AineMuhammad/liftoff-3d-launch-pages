import { Suspense } from "react";
import { CaptureView } from "./CaptureView";

export const metadata = { robots: { index: false } };

/**
 * Harness that `npm run renders` screenshots to produce the static poster images.
 * The `.dev.tsx` extension is only routed by `next dev` (see next.config.ts), so it never ships in the export.
 */
export default function CapturePage() {
  return (
    <Suspense>
      <CaptureView />
    </Suspense>
  );
}
