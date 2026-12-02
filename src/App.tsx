import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import "./App.css";
import { CanvasBoard, usePixelCanvas } from "./features/canvas";
import { SaveControls } from "./features/gallery";
import { isPixelImage } from "./features/gallery/storage";

function App() {
  const canvas = usePixelCanvas();
  const loadPixels = canvas.loadPixels;
  const location = useLocation();
  const navigate = useNavigate();
  const handledLocationKey = useRef<string | null>(null);

  useEffect(() => {
    if (handledLocationKey.current === location.key) {
      return;
    }

    const navigationState = location.state as { pixels?: unknown } | null;
    if (!isPixelImage(navigationState?.pixels)) {
      return;
    }

    handledLocationKey.current = location.key;
    loadPixels(navigationState.pixels);
    navigate(`${location.pathname}${location.search}${location.hash}`, {
      replace: true,
      state: null,
    });
  }, [
    loadPixels,
    location.hash,
    location.key,
    location.pathname,
    location.search,
    location.state,
    navigate,
  ]);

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
      <SaveControls pixels={canvas.pixels} />
    </main>
  );
}

export default App;
