export const GRID_SIZE = 16;

/** A hex color like "#ff0000", or null for an empty pixel. */
export type Pixel = string | null;

export type Tool = "draw" | "erase";

export function createBlankPixels(): Pixel[] {
  return Array(GRID_SIZE * GRID_SIZE).fill(null);
}
