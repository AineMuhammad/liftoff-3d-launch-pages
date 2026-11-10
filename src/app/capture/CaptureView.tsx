"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { templates } from "@/content/templates";
import { frameProgress } from "@/lib/scroll-math";

// The canvas reads window/navigator on mount, so it must never render on the server.
const SceneCanvas = dynamic(() => import("@/three/SceneCanvas").then((mod) => mod.SceneCanvas), { ssr: false });

export function CaptureView() {
  const params = useSearchParams();
  const content = templates.find((entry) => entry.content.slug === params.get("template"))?.content;
  const frame = Number(params.get("frame") ?? 0);
  const [ready, setReady] = useState(false);

  // Posters need a transparent background so they sit on any theme; the body is otherwise painted with --bg.
  useEffect(() => {
    document.documentElement.style.background = "transparent";
    document.body.style.background = "transparent";
  }, []);
  const [progress] = useState(() => ({ value: content ? frameProgress(frame, content.story.steps.length + 1) : 0 }));

  if (!content) return <p>Unknown template. Use ?template=&lt;slug&gt;&amp;frame=&lt;n&gt;</p>;

  return (
    <div data-template={content.slug} data-theme={content.theme} data-capture-ready={ready} className="fixed inset-0">
      <SceneCanvas scene={content.story.scene} progress={progress} activeStep={frame} capture onReady={() => setReady(true)} />
    </div>
  );
}
