import { CanvasBoard, usePixelCanvas } from "../features/canvas";
import { SaveControls, useImageToEdit } from "../features/gallery";
import { Toolbar } from "../features/toolbar";
import styles from "./EditorPage.module.css";

export function EditorPage() {
  // Set when the user arrived here via "Edit in canvas" on the gallery page.
  const imageToEdit = useImageToEdit();

  const {
    pixels,
    tool,
    activeColor,
    setTool,
    setActiveColor,
    paintPixel,
    clearCanvas,
  } = usePixelCanvas(imageToEdit?.pixels);

  return (
    <main className={styles.editor}>
      <Toolbar
        tool={tool}
        activeColor={activeColor}
        onToolChange={setTool}
        onColorChange={setActiveColor}
        onClear={clearCanvas}
      />
      <CanvasBoard pixels={pixels} onPaintPixel={paintPixel} />
      <SaveControls
        pixels={pixels}
        editingImageIndex={imageToEdit?.imageIndex ?? null}
      />
    </main>
  );
}
