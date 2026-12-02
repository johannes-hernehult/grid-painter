import { PIXEL_COUNT } from "../constants";
import type { Pixel } from "../types";

export function createBlankPixels(): Pixel[] {
  return Array.from({ length: PIXEL_COUNT }, () => null);
}

export function isPixelArray(value: unknown): value is Pixel[] {
  return (
    Array.isArray(value) &&
    value.length === PIXEL_COUNT &&
    value.every((pixel) => pixel === null || typeof pixel === "string")
  );
}
