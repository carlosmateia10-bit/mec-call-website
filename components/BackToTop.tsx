"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const aoFazerScroll = () => {
      setVisivel(window.scrollY > 300);
    };

    window.addEventListener("scroll", aoFazerScroll);
    return () => window.removeEventListener("scroll", aoFazerScroll);
  }, []);

  const voltarAoTopo = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={voltarAoTopo}
      aria-label="Voltar ao topo"
      className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-azul-escuro text-white shadow-lg transition-opacity duration-300 hover:bg-azul-escuro/90 ${
        visivel ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 15l7-7 7 7"
        />
      </svg>
    </button>
  );
}
