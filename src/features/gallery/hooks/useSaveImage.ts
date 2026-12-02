import { useState } from "react";
import type { Pixel } from "../../canvas";
import {
  addPixelImage,
  GalleryFullError,
  updatePixelImage,
} from "../storage";

/**
 * Saves the canvas to the gallery. When `editingImageIndex` is set, the
 * existing image is overwritten instead of a new one being added.
 */
export function useSaveImage(editingImageIndex: number | null) {
  const [status, setStatus] = useState("");

  function saveImage(pixels: Pixel[]) {
    try {
      if (editingImageIndex === null) {
        addPixelImage(pixels);
        setStatus("Image saved to the gallery.");
      } else {
        updatePixelImage(editingImageIndex, pixels);
        setStatus("Image updated in the gallery.");
      }
    } catch (error) {
      setStatus(
        error instanceof GalleryFullError
          ? "The gallery is full. Delete an image before saving another."
          : "Could not save the image. Check your browser storage settings.",
      );
    }
  }

  return { status, saveImage };
}
