import type { Pixel, PixelTool } from "../hooks/usePixelCanvas";
import styles from "./styles.module.css";

const QUICK_COLORS = [
  { name: "Charcoal", value: "#222222" },
  { name: "Black", value: "#000000" },
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Yellow", value: "#facc15" },
  { name: "Green", value: "#22c55e" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#a855f7" },
  { name: "White", value: "#ffffff" },
];

interface CanvasBoardProps {
  pixels: Pixel[];
  tool: PixelTool;
  activeColor: string;
  setTool: (tool: PixelTool) => void;
  setActiveColor: (color: string) => void;
  paintPixel: (index: number) => void;
  clearCanvas: () => void;
}

export function CanvasBoard({
  pixels,
  tool,
  activeColor,
  setTool,
  setActiveColor,
  paintPixel,
  clearCanvas,
}: CanvasBoardProps) {

  function paintPixelAtPointer(clientX: number, clientY: number) {
    const target = document
      .elementFromPoint(clientX, clientY)
      ?.closest<HTMLElement>("[data-pixel-index]");
    const index = Number(target?.dataset.pixelIndex);

    if (target && Number.isInteger(index)) {
      paintPixel(index);
    }
  }

  return (
    <section>
      <div className={styles.canvasTools} role="group" aria-label="Canvas tools">
        <button
          type="button"
          aria-pressed={tool === "draw"}
          className={styles.toolButton}
          onClick={() => setTool("draw")}
        >
          Draw
        </button>
        <button
          type="button"
          className={styles.toolButton}
          onClick={clearCanvas}
        >
          Reset
        </button>
        <label className={styles.colorControl}>
          <span>Custom</span>
          <input
            type="color"
            aria-label="Custom drawing color"
            className={styles.colorInput}
            value={activeColor}
            onChange={(event) => setActiveColor(event.target.value)}
          />
        </label>
        <div className={styles.quickColors} role="group" aria-label="Quick colors">
          <span>Quick</span>
          {QUICK_COLORS.map(({ name, value }) => (
            <button
              key={value}
              type="button"
              aria-label={`Select ${name}`}
              aria-pressed={activeColor.toLowerCase() === value}
              title={name}
              className={styles.quickColor}
              style={{ backgroundColor: value }}
              onClick={() => setActiveColor(value)}
            />
          ))}
        </div>
      </div>
      <div
        className={styles.canvasBoard}
        onPointerDown={(event) => {
          if (event.button !== 0) {
            return;
          }

          event.currentTarget.setPointerCapture(event.pointerId);
          paintPixelAtPointer(event.clientX, event.clientY);
        }}
        onPointerMove={(event) => {
          if ((event.buttons & 1) === 1) {
            paintPixelAtPointer(event.clientX, event.clientY);
          }
        }}
      >
        {pixels.map((color, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Pixel ${index + 1}`}
            data-pixel-index={index}
            className={styles.pixel}
            style={{ backgroundColor: color ?? undefined }}
            onClick={() => paintPixel(index)}
          />
        ))}
      </div>
    </section>
  );
}
