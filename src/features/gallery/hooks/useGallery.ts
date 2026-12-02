import { useState } from "react";
import { deletePixelImage, loadPixelImages, type PixelImage } from "../storage";

/** Loads the saved images and handles deleting them. */
export function useGallery() {
  const [images, setImages] = useState<PixelImage[]>(loadPixelImages);
  const [error, setError] = useState("");

  function deleteImage(imageIndex: number) {
    try {
      deletePixelImage(imageIndex);
      setImages((current) => current.filter((_, i) => i !== imageIndex));
      setError("");
    } catch {
      setError("Could not delete the image from browser storage.");
    }
  }

  return { images, error, deleteImage };
}
