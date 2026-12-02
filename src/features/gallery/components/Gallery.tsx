import { useState } from "react";
import { useNavigate } from "react-router";
import type { PixelImage } from "../storage";
import {
  deletePixelImage,
  loadPixelImages,
  MAX_GALLERY_IMAGES,
} from "../storage";
import styles from "./Gallery.module.css";

export function Gallery() {
  const [images, setImages] = useState<PixelImage[]>(loadPixelImages);
  const [deleteError, setDeleteError] = useState("");
  const navigate = useNavigate();

  function handleDelete(imageIndex: number) {
    try {
      deletePixelImage(imageIndex);
      setImages((currentImages) =>
        currentImages.filter((_, index) => index !== imageIndex),
      );
      setDeleteError("");
    } catch {
      setDeleteError("Could not delete the image from browser storage.");
    }
  }

  return (
    <main className={styles.gallery}>
      <h1>Gallery</h1>
      <p>{images.length} / {MAX_GALLERY_IMAGES} images</p>
      {deleteError && <p role="alert">{deleteError}</p>}
      {images.length === 0 ? (
        <p>No saved images yet.</p>
      ) : (
        <ol className={styles.imageList}>
          {images.map((pixels, imageIndex) => (
            <li className={styles.imageItem} key={imageIndex}>
              <div
                className={styles.imagePreview}
                role="img"
                aria-label={`Saved pixel image ${imageIndex + 1}`}
              >
                {pixels.map((color, pixelIndex) => (
                  <span
                    key={pixelIndex}
                    className={styles.previewPixel}
                    style={{ backgroundColor: color ?? "#ffffff" }}
                  />
                ))}
              </div>
              <p>Image {imageIndex + 1}</p>
              <div className={styles.imageActions}>
                <button
                  className={styles.editButton}
                  type="button"
                  onClick={() =>
                    navigate("/", { state: { pixels, imageIndex } })
                  }
                >
                  Edit in canvas
                </button>
                <button
                  className={styles.deleteButton}
                  type="button"
                  aria-label={`Delete image ${imageIndex + 1}`}
                  onClick={() => handleDelete(imageIndex)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
