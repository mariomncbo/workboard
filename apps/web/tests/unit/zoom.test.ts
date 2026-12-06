import { describe, expect, test } from "vitest";
import { clampZoom, formatZoom, isActualSize, parseZoom, unzoomTransform, zoomCookie } from "@/lib/zoom";

describe("zoom", () => {
  test("se ajusta a pasos del 5 % entre el 75 % y el 150 %", () => {
    expect(clampZoom(1.03)).toBe(1.05);
    expect(clampZoom(0.5)).toBe(0.75);
    expect(clampZoom(3)).toBe(1.5);
    expect(clampZoom(1.1 + 0.05)).toBe(1.15);
  });

  test("un valor guardado que falta o no es un número vuelve al tamaño real", () => {
    expect(parseZoom(undefined)).toBe(1);
    expect(parseZoom("")).toBe(1);
    expect(parseZoom("abc")).toBe(1);
    expect(parseZoom("1.25")).toBe(1.25);
  });

  test("porcentaje y tamaño real", () => {
    expect(formatZoom(1.25)).toBe("125 %");
    expect(isActualSize(1.0000001)).toBe(true);
    expect(isActualSize(1.05)).toBe(false);
  });

  test("cookie para todo el sitio", () => {
    expect(zoomCookie("board", 1.2)).toMatch(/^workboard-zoom-board=1.2; Path=\/;/);
  });

  test("el desplazamiento al arrastrar se pasa a las unidades del contenido ampliado", () => {
    expect(unzoomTransform({ x: 30, y: -15, scaleX: 1, scaleY: 1 }, 1.5)).toEqual({ x: 20, y: -10, scaleX: 1, scaleY: 1 });
    expect(unzoomTransform(null, 1.5)).toBeNull();
  });
});
