"use client";

import { useEffect, useState } from "react";

const DESIGN_WIDTH = 2132;
const DESIGN_HEIGHT = 5274;

export function PencilPortfolio() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => setScale(Math.min(1, window.innerWidth / DESIGN_WIDTH));
    updateScale();
    window.addEventListener("resize", updateScale, { passive: true });
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <main
      className="pencil-portfolio-shell"
      style={{ height: DESIGN_HEIGHT * scale }}
    >
      <iframe
        className="pencil-portfolio-frame"
        src="/pencil-export/index.html"
        title="Mallikarjun G D portfolio"
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transform: `scale(${scale})`,
        }}
      />
    </main>
  );
}
