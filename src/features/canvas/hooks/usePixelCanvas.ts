import { useState } from "react";
import { DEFAULT_COLOR, PIXEL_COUNT } from "../constants";
import type { Pixel, PixelTool } from "../types";
import { createBlankPixels } from "../utils/pixels";

/**
 * Owns the canvas state: the pixels, the selected tool and the active color.
 * Pass `initialPixels` to start from an existing image instead of a blank one.
 */
export function usePixelCanvas(initialPixels?: Pixel[]) {
  const [pixels, setPixels] = useState<Pixel[]>(
    () => initialPixels ?? createBlankPixels(),
  );
  const [tool, setTool] = useState<PixelTool>("draw");
  const [activeColor, setActiveColor] = useState(DEFAULT_COLOR);

  function paintPixel(index: number) {
    if (index < 0 || index >= PIXEL_COUNT) {
      return;
    }

    const newColor = tool === "erase" ? null : activeColor;

    setPixels((currentPixels) => {
      // Dragging fires this many times per pixel; skip no-op updates.
      if (currentPixels[index] === newColor) {
        return currentPixels;
      }

      return currentPixels.map((pixel, i) => (i === index ? newColor : pixel));
    });
  }

  function clearCanvas() {
    setPixels(createBlankPixels());
  }

  return {
    pixels,
    tool,
    activeColor,
    setTool,
    setActiveColor,
    paintPixel,
    clearCanvas,
  };
}
