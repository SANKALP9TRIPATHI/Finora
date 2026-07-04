import { useEffect, useRef } from "react";

/**
 * AnimatedBackground — renders a unique animated background per page.
 * Variants: "mesh", "radar", "grid", "waves", "stream", "ticker", "particles"
 */
function AnimatedBackground({ variant = "particles" }) {
  const canvasRef = useRef(null);

  // For variants that need extra DOM elements (stream has multiple lines)
  useEffect(() => {
    if (variant !== "stream-canvas") return;
    // Additional canvas-based animations could go here
  }, [variant]);

  const classMap = {
    mesh: "bg-mesh",
    radar: "bg-radar",
    grid: "bg-grid",
    waves: "bg-waves",
    stream: "bg-stream",
    ticker: "bg-ticker",
    particles: "bg-particles",
  };

  const bgClass = classMap[variant] || classMap.particles;

  // For stream variant, add extra animated lines
  if (variant === "stream") {
    return (
      <>
        <div className={bgClass} />
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                width: "1px",
                height: `${60 + Math.random() * 100}px`,
                background: `linear-gradient(to bottom, transparent, var(--accent), transparent)`,
                opacity: 0.08 + Math.random() * 0.08,
                left: `${15 + i * 18}%`,
                animation: `streamFall ${6 + Math.random() * 6}s infinite linear`,
                animationDelay: `${-Math.random() * 8}s`,
              }}
            />
          ))}
        </div>
      </>
    );
  }

  // For radar variant, add extra concentric rings
  if (variant === "radar") {
    return (
      <>
        <div className={bgClass} />
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                width: `${300 + i * 200}px`,
                height: `${300 + i * 200}px`,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                borderRadius: "50%",
                border: "1px solid var(--accent-border)",
                opacity: 0.1,
                animation: `radarPulse ${4 + i}s infinite ease-out`,
                animationDelay: `${i * 1.2}s`,
              }}
            />
          ))}
        </div>
      </>
    );
  }

  return <div className={bgClass} />;
}

export default AnimatedBackground;
