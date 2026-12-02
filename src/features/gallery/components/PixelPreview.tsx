import { GRID_SIZE, type Pixel } from "../../canvas";
import styles from "./PixelPreview.module.css";

interface PixelPreviewProps {
  pixels: Pixel[];
  label: string;
}

export function PixelPreview({ pixels, label }: PixelPreviewProps) {
  return (
    <div
      className={styles.preview}
      style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
      role="img"
      aria-label={label}
    >
      {pixels.map((color, index) => (
        <span
          key={index}
          className={styles.pixel}
          style={{ backgroundColor: color ?? "#ffffff" }}
        />
      ))}
    </div>
  );
}
