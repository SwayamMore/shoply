
import { useEffect, useState } from "react";

function MagicalCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [particles, setParticles] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isTouchDevice =
      window.matchMedia("(hover: none), (pointer: coarse)").matches;

    if (isTouchDevice) return;

    let particleId = 0;

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;

      setPosition({ x: clientX, y: clientY });
      setIsVisible(true);

      const id = particleId++;

      setParticles((prev) => [
        ...prev.slice(-18),
        {
          id,
          x: clientX,
          y: clientY,
          size: Math.random() * 7 + 3,
        },
      ]);

      setTimeout(() => {
        setParticles((prev) =>
          prev.filter((particle) => particle.id !== id)
        );
      }, 500);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <>
      <div
        className={`magical-cursor ${isVisible ? "visible" : ""}`}
        style={{
          left: position.x,
          top: position.y,
        }}
      />

      {particles.map((particle) => (
        <span
          key={particle.id}
          className="cursor-sparkle"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}
    </>
  );
}

export default MagicalCursor;
