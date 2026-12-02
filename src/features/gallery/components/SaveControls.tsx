import { useState } from "react";
import type { Pixel } from "../../canvas/hooks/usePixelCanvas";
import { savePixelImage } from "../storage";

interface SaveControlsProps {
  pixels: readonly Pixel[];
}

export function SaveControls({ pixels }: SaveControlsProps) {
  const [status, setStatus] = useState("");

  function handleSave() {
    try {
      savePixelImage(pixels);
      setStatus("Image saved to the gallery.");
    } catch {
      setStatus("Could not save the image. Check your browser storage settings.");
    }
  }

  return (
    <div className="save-controls">
      <button className="save-button" type="button" onClick={handleSave}>
        Save image to gallery
      </button>
      {status && <p role="status">{status}</p>}
    </div>
  );
}
