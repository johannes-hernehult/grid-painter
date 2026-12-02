import { Button } from "../../../shared";
import type { Pixel } from "../../canvas";
import { useSaveImage } from "../hooks/useSaveImage";
import styles from "./SaveControls.module.css";

interface SaveControlsProps {
  pixels: Pixel[];
  editingImageIndex: number | null;
}

export function SaveControls({ pixels, editingImageIndex }: SaveControlsProps) {
  const { status, saveImage } = useSaveImage(editingImageIndex);
  const isEditing = editingImageIndex !== null;

  return (
    <div className={styles.controls}>
      <Button variant="filled" onClick={() => saveImage(pixels)}>
        {isEditing ? "Update image in gallery" : "Save image to gallery"}
      </Button>
      {status && <p role="status">{status}</p>}
    </div>
  );
}
