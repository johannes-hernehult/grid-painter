import { PIXEL_COUNT, type Pixel } from "../canvas/hooks/usePixelCanvas";

export const GALLERY_STORAGE_KEY = "grid-painter:gallery:v1";
export type PixelImage = Pixel[];

export function isPixelImage(value: unknown): value is PixelImage {
  return (
    Array.isArray(value) &&
    value.length === PIXEL_COUNT &&
    value.every((pixel) => pixel === null || typeof pixel === "string")
  );
}

export function loadPixelImages(): PixelImage[] {
  try {
    const savedImages = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (!savedImages) {
      return [];
    }

    const parsed: unknown = JSON.parse(savedImages);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isPixelImage);
  } catch {
    return [];
  }
}

export function deletePixelImage(imageIndex: number): void {
  const savedImages = loadPixelImages();
  if (
    !Number.isInteger(imageIndex) ||
    imageIndex < 0 ||
    imageIndex >= savedImages.length
  ) {
    throw new Error("The selected gallery image does not exist.");
  }

  savedImages.splice(imageIndex, 1);
  localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(savedImages));
}

export function savePixelImage(pixels: readonly Pixel[]): void {
  if (!isPixelImage(pixels)) {
    throw new Error(`A saved image must contain exactly ${PIXEL_COUNT} pixels.`);
  }

  const savedImages = loadPixelImages();
  localStorage.setItem(
    GALLERY_STORAGE_KEY,
    JSON.stringify([...savedImages, [...pixels]]),
  );
}
