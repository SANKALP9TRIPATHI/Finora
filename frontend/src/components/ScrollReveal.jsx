import { useEffect, useRef, useState } from "react";

/**
 * ScrollReveal — wraps children and animates them in when scrolled into view.
 * Uses Intersection Observer for performance.
 * Props:
 *   delay — stagger delay index (0-4)
 *   direction — "up" | "left" | "right" (default: "up")
 *   threshold — visibility threshold (default: 0.1)
 *   className — additional classes
 */
function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  threshold = 0.1,
  className = "",
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  const getInitialTransform = () => {
    switch (direction) {
      case "left":
        return "translateX(-30px)";
      case "right":
        return "translateX(30px)";
      default:
        return "translateY(24px)";
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translate(0, 0)" : getInitialTransform(),
        transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay * 0.1}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay * 0.1}s`,
      }}
    >
      {children}
    </div>
  );
}

export default ScrollReveal;
