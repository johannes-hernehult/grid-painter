import type { Pixel } from "./pixels";

export const MAX_IMAGES = 32;

const STORAGE_KEY = "grid-painter:gallery:v1";

/** Returns every saved image. An image is a list of pixels. */
export function loadImages(): Pixel[][] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const images = saved ? JSON.parse(saved) : [];
    return Array.isArray(images) ? images : [];
  } catch {
    return [];
  }
}

/** Replaces all saved images. Throws if the browser refuses to store them. */
export function saveImages(images: Pixel[][]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(images));
}
