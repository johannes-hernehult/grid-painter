import { PIXEL_COUNT, type Pixel } from "../canvas/hooks/usePixelCanvas";

export const GALLERY_STORAGE_KEY = "grid-painter:gallery:v1";
export const MAX_GALLERY_IMAGES = 32;
export type PixelImage = Pixel[];

export class GalleryFullError extends Error {
  constructor() {
    super(`The gallery can hold up to ${MAX_GALLERY_IMAGES} images.`);
    this.name = "GalleryFullError";
  }
}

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

    return parsed.filter(isPixelImage).slice(0, MAX_GALLERY_IMAGES);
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

export function savePixelImage(
  pixels: readonly Pixel[],
  imageIndex?: number,
): void {
  if (!isPixelImage(pixels)) {
    throw new Error(`A saved image must contain exactly ${PIXEL_COUNT} pixels.`);
  }

  const savedImages = loadPixelImages();
  if (imageIndex !== undefined) {
    if (
      !Number.isInteger(imageIndex) ||
      imageIndex < 0 ||
      imageIndex >= savedImages.length
    ) {
      throw new Error("The selected gallery image does not exist.");
    }

    savedImages[imageIndex] = [...pixels];
  } else {
    if (savedImages.length >= MAX_GALLERY_IMAGES) {
      throw new GalleryFullError();
    }

    savedImages.push([...pixels]);
  }

  localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(savedImages));
}
