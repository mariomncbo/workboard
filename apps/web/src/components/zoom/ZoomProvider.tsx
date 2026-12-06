"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { clampZoom, zoomCookie, type ZoomLevels, type ZoomTarget } from "@/lib/zoom";

type ZoomContextValue = {
  zoom: ZoomLevels;
  setZoom: (target: ZoomTarget, value: number) => void;
};

const ZoomContext = createContext<ZoomContextValue | null>(null);

/** The zoom of Home and of the boards, changed in "Configuración". */
export function useZoom(): ZoomContextValue {
  const value = use(ZoomContext);
  if (!value) throw new Error("useZoom must be used inside ZoomProvider");
  return value;
}

/** Holds the zoom read on the server and saves each change in its cookie. */
export function ZoomProvider({ initialZoom, children }: { initialZoom: ZoomLevels; children: ReactNode }) {
  const [zoom, setZoomLevels] = useState(initialZoom);

  function setZoom(target: ZoomTarget, value: number) {
    const clamped = clampZoom(value);
    document.cookie = zoomCookie(target, clamped);
    setZoomLevels((current) => ({ ...current, [target]: clamped }));
  }

  return <ZoomContext value={{ zoom, setZoom }}>{children}</ZoomContext>;
}
