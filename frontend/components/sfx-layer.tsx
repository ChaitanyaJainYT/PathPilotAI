"use client";

import { useEffect } from "react";
import { playSfx, type SfxName } from "../lib/sfx";

export default function SfxLayer() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.("[data-sfx]");
      if (!el) return;
      playSfx((el.getAttribute("data-sfx") as SfxName) || "click");
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return null;
}
