import { useState } from "react";
import { useNavigate } from "react-router";
import { Preview } from "../components/Preview";
import { loadImages, MAX_IMAGES, saveImages } from "../storage";

export function GalleryPage() {
  const navigate = useNavigate();
  const [images, setImages] = useState(loadImages);
  const [error, setError] = useState("");

  function editImage(index: number) {
    navigate("/", { state: { imageIndex: index } });
  }

  function deleteImage(index: number) {
    const remaining = images.filter((_, i) => i !== index);

    try {
      saveImages(remaining);
      setImages(remaining);
      setError("");
    } catch {
      setError("Could not delete the image from browser storage.");
    }
  }

  return (
    <main className="gallery">
      <h1>Gallery</h1>
      <p className="gallery-count">
        {images.length} / {MAX_IMAGES} images
      </p>
      {error && <p className="alert" role="alert">{error}</p>}

      {images.length === 0 && <p>No saved images yet.</p>}

      <ol className="gallery-list">
        {images.map((pixels, index) => (
          <li key={index} className="gallery-item">
            <Preview pixels={pixels} label={`Saved pixel image ${index + 1}`} />
            <p className="gallery-title">Image {index + 1}</p>
            <div className="gallery-actions">
              <button type="button" className="button" onClick={() => editImage(index)}>
                Edit in canvas
              </button>
              <button
                type="button"
                className="button danger"
                aria-label={`Delete image ${index + 1}`}
                onClick={() => deleteImage(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
