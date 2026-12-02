import { useState } from "react";
import { useLocation } from "react-router";
import { Toolbar } from "../components/Toolbar";
import { createBlankPixels, type Pixel, type Tool } from "../pixels";
import { loadImages, MAX_IMAGES, saveImages } from "../storage";
import { Board } from "../components/Board";

export function EditorPage() {
  // The gallery sends us here with { imageIndex } when you click "Edit".
  // When you open the page normally, there is no state and we start blank.
  const location = useLocation();
  const editingIndex: number | null = location.state?.imageIndex ?? null;

  const [pixels, setPixels] = useState<Pixel[]>(() => {
    if (editingIndex === null) {
      return createBlankPixels();
    }
    return loadImages()[editingIndex] ?? createBlankPixels();
  });
  const [tool, setTool] = useState<Tool>("draw");
  const [color, setColor] = useState("#222222");
  const [message, setMessage] = useState("");

  function paintPixel(index: number) {
    const newColor = tool === "draw" ? color : null;

    // Use the "current" value so fast drags never overwrite each other.
    setPixels((current) =>
      current.map((pixel, i) => (i === index ? newColor : pixel)),
    );
  }

  function updateColor(newColor: string) {
    setColor(newColor);
    setTool("draw");
  }

  function resetCanvas() {
    setPixels(createBlankPixels());
  }

  function saveImage() {
    try {
      const images = loadImages();

      if (editingIndex === null) {
        if (images.length >= MAX_IMAGES) {
          setMessage("The gallery is full. Delete an image before saving.");
          return;
        }
        saveImages([...images, pixels]);
        setMessage("Image saved to the gallery.");
      } else {
        images[editingIndex] = pixels;
        saveImages(images);
        setMessage("Image updated in the gallery.");
      }
    } catch {
      setMessage("Could not save the image. Check your browser storage settings.");
    }
  }

  return (
    <main className="editor">
      <Toolbar
        tool={tool}
        color={color}
        onToolChange={setTool}
        onColorChange={updateColor}
        onReset={resetCanvas}
      />

      <Board pixels={pixels} onPaint={paintPixel} />

      <div className="save-controls">
        <button type="button" className="button primary" onClick={saveImage}>
          {editingIndex === null ? "Save image to gallery" : "Update image in gallery"}
        </button>
        {message && <p role="status">{message}</p>}
      </div>
    </main>
  );
}
