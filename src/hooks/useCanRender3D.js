"use client";

import { useEffect, useState } from "react";

/**
 * Decides whether the device should get the WebGL hero.
 * Falls back to the static marble artwork on reduced motion, small screens,
 * Save-Data, low memory / low core devices, or when WebGL is unavailable.
 */
export default function useCanRender3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const nav = navigator;
    const saveData = nav.connection?.saveData;
    const lowMem = typeof nav.deviceMemory === "number" && nav.deviceMemory < 4;
    const lowCpu = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency < 4;
    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- capability detection must run on the client
    setOk(!reduce && !small && !saveData && !lowMem && !lowCpu && webgl);
  }, []);
  return ok;
}
