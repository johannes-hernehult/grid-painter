import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import "./App.css";
import { CanvasBoard, usePixelCanvas } from "./features/canvas";
import { SaveControls } from "./features/gallery";
import { isPixelImage } from "./features/gallery/storage";

function App() {
  const canvas = usePixelCanvas();
  const loadPixels = canvas.loadPixels;
  const location = useLocation();
  const handledLocationKey = useRef<string | null>(null);
  const navigationState = location.state as
    | { pixels?: unknown; imageIndex?: unknown }
    | null;
  const navigationPixels = navigationState?.pixels;
  const editingImageIndex =
    typeof navigationState?.imageIndex === "number" &&
    Number.isInteger(navigationState.imageIndex) &&
    navigationState.imageIndex >= 0
      ? navigationState.imageIndex
      : null;

  useEffect(() => {
    if (handledLocationKey.current === location.key) {
      return;
    }

    if (!isPixelImage(navigationPixels)) {
      return;
    }

    handledLocationKey.current = location.key;
    loadPixels(navigationPixels);
  }, [loadPixels, location.key, navigationPixels]);

  return (
    <main className="app">
      <CanvasBoard
        pixels={canvas.pixels}
        tool={canvas.tool}
        activeColor={canvas.activeColor}
        setTool={canvas.setTool}
        setActiveColor={canvas.setActiveColor}
        paintPixel={canvas.paintPixel}
        clearCanvas={canvas.clearCanvas}
      />
      <SaveControls
        pixels={canvas.pixels}
        editingImageIndex={editingImageIndex}
      />
    </main>
  );
}

export default App;
