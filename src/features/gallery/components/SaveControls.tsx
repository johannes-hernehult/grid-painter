import { useState } from "react";
import type { Pixel } from "../../canvas/hooks/usePixelCanvas";
import { GalleryFullError, savePixelImage } from "../storage";

interface SaveControlsProps {
  pixels: readonly Pixel[];
  editingImageIndex: number | null;
}

export function SaveControls({
  pixels,
  editingImageIndex,
}: SaveControlsProps) {
  const [status, setStatus] = useState("");

  function handleSave() {
    try {
      savePixelImage(pixels, editingImageIndex ?? undefined);
      setStatus(
        editingImageIndex === null
          ? "Image saved to the gallery."
          : "Image updated in the gallery.",
      );
    } catch (error) {
      setStatus(
        error instanceof GalleryFullError
          ? "The gallery is full. Delete an image before saving another."
          : "Could not save the image. Check your browser storage settings.",
      );
    }
  }

  return (
    <div className="save-controls">
      <button className="save-button" type="button" onClick={handleSave}>
        {editingImageIndex === null
          ? "Save image to gallery"
          : "Update image in gallery"}
      </button>
      {status && <p role="status">{status}</p>}
    </div>
  );
}
