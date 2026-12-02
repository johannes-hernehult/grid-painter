import { GRID_SIZE, type Pixel } from "../pixels";

interface PreviewProps {
  pixels: Pixel[];
  label: string;
}

/** A small, read-only picture of a saved image. */
export function Preview({ pixels, label }: PreviewProps) {
  return (
    <div
      className="preview"
      role="img"
      aria-label={label}
      style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
    >
      {pixels.map((color, index) => (
        <div
          key={index}
          className="preview-pixel"
          style={{ backgroundColor: color ?? undefined }}
        />
      ))}
    </div>
  );
}
