import { Button } from "../../../shared";
import type { Pixel } from "../../canvas";
import { PixelPreview } from "./PixelPreview";
import styles from "./GalleryItem.module.css";

interface GalleryItemProps {
  pixels: Pixel[];
  imageNumber: number;
  onEdit: () => void;
  onDelete: () => void;
}

export function GalleryItem({
  pixels,
  imageNumber,
  onEdit,
  onDelete,
}: GalleryItemProps) {
  return (
    <li className={styles.item}>
      <PixelPreview pixels={pixels} label={`Saved pixel image ${imageNumber}`} />
      <p className={styles.title}>Image {imageNumber}</p>
      <div className={styles.actions}>
        <Button onClick={onEdit}>Edit in canvas</Button>
        <Button
          variant="danger"
          aria-label={`Delete image ${imageNumber}`}
          onClick={onDelete}
        >
          Delete
        </Button>
      </div>
    </li>
  );
}
