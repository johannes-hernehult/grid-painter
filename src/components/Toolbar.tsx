import type { Tool } from "../pixels";

const COLORS = [
  { name: "Charcoal", value: "#222222" },
  { name: "Black", value: "#000000" },
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Yellow", value: "#facc15" },
  { name: "Green", value: "#22c55e" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#a855f7" },
];

interface ToolbarProps {
  tool: Tool;
  color: string;
  onToolChange: (tool: Tool) => void;
  onColorChange: (color: string) => void;
  onReset: () => void;
}

export function Toolbar({
  tool,
  color,
  onToolChange,
  onColorChange,
  onReset,
}: ToolbarProps) {
  return (
    <div className="toolbar" role="group" aria-label="Canvas tools">
      <button
        type="button"
        className="button"
        aria-pressed={tool === "draw"}
        onClick={() => onToolChange("draw")}
      >
        Draw
      </button>
      <button
        type="button"
        className="button"
        aria-pressed={tool === "erase"}
        onClick={() => onToolChange("erase")}
      >
        Erase
      </button>
      <button type="button" className="button" onClick={onReset}>
        Reset
      </button>

      <div className="swatches" role="group" aria-label="Colors">
        {COLORS.map((swatch) => (
          <button
            key={swatch.value}
            type="button"
            className="swatch"
            title={swatch.name}
            aria-label={`Select ${swatch.name}`}
            aria-pressed={color === swatch.value}
            style={{ backgroundColor: swatch.value }}
            onClick={() => onColorChange(swatch.value)}
          />
        ))}
      </div>
    </div>
  );
}
