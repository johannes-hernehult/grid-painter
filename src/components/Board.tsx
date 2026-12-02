import { GRID_SIZE, type Pixel } from "../pixels";

interface BoardProps {
  pixels: Pixel[];
  onPaint: (index: number) => void;
}

export function Board({ pixels, onPaint }: BoardProps) {
  return (
    <div
      className="board"
      style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
    >
      {pixels.map((color, index) => (
        <button
          key={index}
          type="button"
          className="pixel"
          aria-label={`Pixel ${index + 1}`}
          style={{ backgroundColor: color ?? undefined }}
          onPointerDown={(event) => {
            // Touch screens lock the pointer to the first pixel touched.
            // Release it so dragging can reach the other pixels.
            event.currentTarget.releasePointerCapture(event.pointerId);
            onPaint(index);
          }}
          onPointerEnter={(event) => {
            // Only paint while the mouse button (or finger) is held down.
            if (event.buttons === 1) {
              onPaint(index);
            }
          }}
          // Lets keyboard users paint with Enter or Space.
          onClick={() => onPaint(index)}
        />
      ))}
    </div>
  );
}
