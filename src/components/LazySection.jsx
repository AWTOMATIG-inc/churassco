"use client";
import { useState, useEffect, useRef } from "react";

/**
 * A viewport-based lazy loading wrapper using IntersectionObserver.
 * Renders a placeholder before intersection to prevent layout shifts.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components to render when in view.
 * @param {string} [props.placeholderHeight="200px"] - Estimated height of the section to prevent Cumulative Layout Shift (CLS).
 */
export default function LazySection({ children, placeholderHeight = "200px" }) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (isInView) return;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      {
        rootMargin: "300px 0px", // Pre-fetch slightly before it scrolls into view
        threshold: 0,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [isInView]);

  return (
    <div ref={ref} className="w-full">
      {isInView ? (
        children
      ) : (
        <div style={{ height: placeholderHeight }} className="w-full bg-body" />
      )}
    </div>
  );
}
