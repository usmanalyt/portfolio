"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * React.js (.jsx) Floating Scroll-Up Button with subtle scroll threshold reveal
 * (Bedimcode Kai signature scrollup control).
 */
export function ScrollUpButton({ threshold = 340 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY >= threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  if (!visible) return null;

  return (
    <a
      href="#home"
      aria-label="Scroll back to top"
      data-print-hidden="true"
      className="kai-scrollup animate-fade-up"
    >
      <ArrowUp className="h-5 w-5" />
    </a>
  );
}
