import { Button } from "../../../shared";
import type { PixelTool } from "../../canvas";
import { ColorPicker } from "./ColorPicker";
import styles from "./Toolbar.module.css";

interface ToolbarProps {
  tool: PixelTool;
  activeColor: string;
  onToolChange: (tool: PixelTool) => void;
  onColorChange: (color: string) => void;
  onClear: () => void;
}

export function Toolbar({
  tool,
  activeColor,
  onToolChange,
  onColorChange,
  onClear,
}: ToolbarProps) {
  return (
    <div className={styles.toolbar} role="group" aria-label="Canvas tools">
      <Button
        aria-pressed={tool === "draw"}
        onClick={() => onToolChange("draw")}
      >
        Draw
      </Button>
      <Button
        aria-pressed={tool === "erase"}
        onClick={() => onToolChange("erase")}
      >
        Erase
      </Button>
      <Button onClick={onClear}>Reset</Button>
      <ColorPicker activeColor={activeColor} onColorChange={onColorChange} />
    </div>
  );
}
