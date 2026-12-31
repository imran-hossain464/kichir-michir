"use client";

import { useEffect, useRef } from "react";
import { startFireworks } from "../lib/fireworks";

export default function LiveFireworks() {
  const canvas = useRef(null);
  useEffect(() => {
    if (!canvas.current) return;
    return startFireworks(canvas.current, document.getElementById("pause-motion"));
  }, []);
  return <canvas ref={canvas} className="live-fireworks" id="live-fireworks" aria-hidden="true" />;
}
