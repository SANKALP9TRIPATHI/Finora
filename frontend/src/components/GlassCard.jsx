import { useState, useRef } from "react";

/**
 * GlassCard — a glassmorphic card with optional 3D tilt effect on hover.
 * Props:
 *   tilt — enable 3D tilt on mouse move (default: false)
 *   glow — accent glow on hover (default: false)
 *   className — additional classes
 *   children — card content
 *   onClick — click handler
 */
function GlassCard({
  tilt = false,
  glow = false,
  className = "",
  children,
  onClick,
  style = {},
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("");

  const handleMouseMove = (e) => {
    if (!tilt || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    setTransform(
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`
    );
  };

  const handleMouseLeave = () => {
    if (!tilt) return;
    setTransform("");
  };

  return (
    <div
      ref={cardRef}
      className={`glass-card ${glow ? "glow-hover" : ""} ${className}`}
      style={{
        transform: transform || undefined,
        transition: transform
          ? "transform 0.1s ease-out, box-shadow 0.25s ease"
          : "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease",
        willChange: tilt ? "transform" : undefined,
        cursor: onClick ? "pointer" : undefined,
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export default GlassCard;
