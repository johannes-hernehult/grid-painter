import { useNavigate } from "react-router";
import {
  GalleryItem,
  MAX_GALLERY_IMAGES,
  useGallery,
  type EditNavigationState,
} from "../features/gallery";
import styles from "./GalleryPage.module.css";

export function GalleryPage() {
  const { images, error, deleteImage } = useGallery();
  const navigate = useNavigate();

  function editImage(imageIndex: number) {
    const state: EditNavigationState = {
      pixels: images[imageIndex],
      imageIndex,
    };
    navigate("/", { state });
  }

  return (
    <main className={styles.gallery}>
      <h1>Gallery</h1>
      <p>
        {images.length} / {MAX_GALLERY_IMAGES} images
      </p>
      {error && <p role="alert">{error}</p>}

      {images.length === 0 ? (
        <p>No saved images yet.</p>
      ) : (
        <ol className={styles.imageList}>
          {images.map((pixels, index) => (
            <GalleryItem
              key={index}
              pixels={pixels}
              imageNumber={index + 1}
              onEdit={() => editImage(index)}
              onDelete={() => deleteImage(index)}
            />
          ))}
        </ol>
      )}
    </main>
  );
}
