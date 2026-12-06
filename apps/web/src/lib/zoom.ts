/**
 * Zoom of the content, as in the macOS app: the board cards in Home and the lists and
 * tasks inside a board each keep their own value, from 75 % to 150 % in steps of 5 %.
 * Stored in a cookie on this browser so the server renders the page already zoomed.
 */
export type ZoomTarget = "home" | "board";
export type ZoomLevels = Record<ZoomTarget, number>;

export const ZOOM_TARGETS: ZoomTarget[] = ["home", "board"];
export const ACTUAL_SIZE = 1;
export const MIN_ZOOM = 0.75;
export const MAX_ZOOM = 1.5;
export const ZOOM_STEP = 0.05;
export const DEFAULT_ZOOM: ZoomLevels = { home: ACTUAL_SIZE, board: ACTUAL_SIZE };

/** One year, like other display preferences. */
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function zoomCookieName(target: ZoomTarget): string {
  return `workboard-zoom-${target}`;
}

/** Rounded to the slider's steps and kept in range. */
export function clampZoom(value: number): number {
  if (!Number.isFinite(value)) return ACTUAL_SIZE;
  const stepped = Math.round(value / ZOOM_STEP) * ZOOM_STEP;
  return Math.round(Math.min(Math.max(stepped, MIN_ZOOM), MAX_ZOOM) * 100) / 100;
}

/** A stored value, or the actual size if it is missing or not a number. */
export function parseZoom(value: string | undefined): number {
  return value === undefined || value.trim() === "" ? ACTUAL_SIZE : clampZoom(Number(value));
}

export function isActualSize(value: number): boolean {
  return Math.abs(value - ACTUAL_SIZE) < ZOOM_STEP / 2;
}

/** "125 %", as the percentages of the interface. */
export function formatZoom(value: number): string {
  return `${Math.round(value * 100)} %`;
}

export function zoomCookie(target: ZoomTarget, value: number): string {
  return `${zoomCookieName(target)}=${clampZoom(value)}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax`;
}

/** A drag transform measured on screen, in the units of an element shown at `zoom`. */
export function unzoomTransform<T extends { x: number; y: number }>(transform: T | null, zoom: number): T | null {
  if (!transform || zoom === ACTUAL_SIZE) return transform;
  return { ...transform, x: transform.x / zoom, y: transform.y / zoom };
}
