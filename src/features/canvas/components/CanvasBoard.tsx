import { GRID_SIZE } from "../constants";
import { usePointerPainting } from "../hooks/usePointerPainting";
import type { Pixel } from "../types";
import styles from "./CanvasBoard.module.css";

interface CanvasBoardProps {
  pixels: Pixel[];
  onPaintPixel: (index: number) => void;
}

export function CanvasBoard({ pixels, onPaintPixel }: CanvasBoardProps) {
  const pointerHandlers = usePointerPainting(onPaintPixel);

  return (
    <div
      className={styles.board}
      style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
      {...pointerHandlers}
    >
      {pixels.map((color, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Pixel ${index + 1}`}
          data-pixel-index={index}
          className={styles.pixel}
          style={{ backgroundColor: color ?? undefined }}
          // Painting by pointer is handled by the board; this keeps keyboard
          // users (Enter / Space) able to paint too.
          onClick={() => onPaintPixel(index)}
        />
      ))}
    </div>
  );
}
