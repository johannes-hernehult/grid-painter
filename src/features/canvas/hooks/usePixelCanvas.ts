import { useCallback, useState } from "react";

export type PixelTool = "draw" | "erase";
export type Pixel = string | null;

export const PIXEL_COUNT = 16 * 16;
const DEFAULT_COLOR = "#222222";

function createBlankCanvas(): Pixel[] {
  return Array.from({ length: PIXEL_COUNT }, () => null);
}

export function usePixelCanvas() {
  const [pixels, setPixels] = useState<Pixel[]>(createBlankCanvas);
  const [tool, setTool] = useState<PixelTool>("draw");
  const [activeColor, setActiveColor] = useState(DEFAULT_COLOR);

  const paintPixel = useCallback(
    (index: number) => {
      if (!Number.isInteger(index) || index < 0 || index >= PIXEL_COUNT) {
        return;
      }

      const color = tool === "erase" ? null : activeColor;
      setPixels((currentPixels) => {
        if (currentPixels[index] === color) {
          return currentPixels;
        }

        const nextPixels = [...currentPixels];
        nextPixels[index] = color;
        return nextPixels;
      });
    },
    [activeColor, tool],
  );

  const loadPixels = useCallback((nextPixels: readonly Pixel[]) => {
    if (
      nextPixels.length !== PIXEL_COUNT ||
      nextPixels.some((pixel) => pixel !== null && typeof pixel !== "string")
    ) {
      return;
    }

    setPixels([...nextPixels]);
  }, []);

  const clearCanvas = useCallback(() => {
    setPixels(createBlankCanvas());
  }, []);

  return {
    pixels,
    tool,
    activeColor,
    setTool,
    setActiveColor,
    paintPixel,
    loadPixels,
    clearCanvas,
  };
}
