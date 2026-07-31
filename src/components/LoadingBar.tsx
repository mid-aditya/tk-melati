"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";

export default function LoadingBar() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prevPath = useRef(pathname);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Route changed → finish loading
  useEffect(() => {
    if (prevPath.current !== pathname) {
      setProgress(100);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      timerRef.current = setTimeout(() => {
        setLoading(false);
        setProgress(0);
      }, 300);
      prevPath.current = pathname;
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [pathname]);

  // Intercept link clicks to show loading bar
  useEffect(() => {
    const handleStart = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (href === prevPath.current) return;

      // Clear previous interval
      if (intervalRef.current) clearInterval(intervalRef.current);

      setLoading(true);
      setProgress(10);

      let p = 10;
      intervalRef.current = setInterval(() => {
        p += Math.random() * 15 + 5;
        if (p > 85) p = 85;
        setProgress(p);
      }, 200);
    };

    document.addEventListener("click", handleStart);
    return () => document.removeEventListener("click", handleStart);
  }, []);

  if (!loading && progress === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        zIndex: 9999,
        background: "transparent",
      }}
    >
      <div
        style={{
          height: "100%",
          background: "linear-gradient(90deg, #F59E0B, #FBBF24, #F59E0B)",
          borderRadius: "0 2px 2px 0",
          transition: "width 0.25s cubic-bezier(0.16,1,0.3,1)",
          width: `${progress}%`,
          boxShadow: progress > 0 && progress < 100 ? "0 0 10px rgba(245,158,11,0.5)" : "none",
          opacity: loading || progress > 0 ? 1 : 0,
        }}
      />
    </div>
  );
}
