import React, { useEffect, useRef } from "react";

const Colorbomb = () => {
  const orbRef = useRef(null);

  useEffect(() => {
    const moveOrb = (e) => {
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    document.addEventListener("mousemove", moveOrb);
    return () => document.removeEventListener("mousemove", moveOrb);
  }, []);

  return (
    <div
      ref={orbRef}
      className="fixed top-0 left-0 z-[9999] w-32 h-32 bg-gradient-to-tr from-pink-500 to-purple-500 blur-[80px] rounded-full opacity-30 pointer-events-none transition-transform duration-200"
      style={{ transform: "translate3d(-50%, -50%, 0)" }}
    />
  );
};

export default Colorbomb;