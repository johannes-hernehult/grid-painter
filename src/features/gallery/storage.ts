import { isPixelArray, type Pixel } from "../canvas";

export type PixelImage = Pixel[];

export const MAX_GALLERY_IMAGES = 32;
const STORAGE_KEY = "grid-painter:gallery:v1";

export class GalleryFullError extends Error {
  constructor() {
    super(`The gallery can hold up to ${MAX_GALLERY_IMAGES} images.`);
    this.name = "GalleryFullError";
  }
}

export function loadPixelImages(): PixelImage[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [];
    }

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isPixelArray).slice(0, MAX_GALLERY_IMAGES);
  } catch {
    return [];
  }
}

function saveAllImages(images: PixelImage[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(images));
}

function assertImageExists(images: PixelImage[], imageIndex: number) {
  if (!images[imageIndex]) {
    throw new Error("The selected gallery image does not exist.");
  }
}

export function addPixelImage(pixels: PixelImage) {
  const images = loadPixelImages();
  if (images.length >= MAX_GALLERY_IMAGES) {
    throw new GalleryFullError();
  }

  saveAllImages([...images, pixels]);
}

export function updatePixelImage(imageIndex: number, pixels: PixelImage) {
  const images = loadPixelImages();
  assertImageExists(images, imageIndex);

  saveAllImages(images.map((image, i) => (i === imageIndex ? pixels : image)));
}

export function deletePixelImage(imageIndex: number) {
  const images = loadPixelImages();
  assertImageExists(images, imageIndex);

  saveAllImages(images.filter((_, i) => i !== imageIndex));
}
