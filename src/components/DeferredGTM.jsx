"use client";
import { useEffect, useState } from "react";
import { GoogleTagManager } from "@next/third-parties/google";

/**
 * Client-side wrapper around GoogleTagManager that defers loading GTM
 * until browser enters idle state, completely removing its impact on early TBT.
 */
export default function DeferredGTM({ gtmId }) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!gtmId) return;

    const loadGTM = () => {
      setShouldLoad(true);
    };

    if (window.requestIdleCallback) {
      const idleCallbackId = window.requestIdleCallback(loadGTM);
      return () => window.cancelIdleCallback(idleCallbackId);
    } else {
      const timer = setTimeout(loadGTM, 2000);
      return () => clearTimeout(timer);
    }
  }, [gtmId]);

  if (!shouldLoad) return null;

  return <GoogleTagManager gtmId={gtmId} />;
}
