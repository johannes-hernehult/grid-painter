import { Link, Route, Routes } from "react-router";
import styles from "./App.module.css";
import { EditorPage } from "./pages/EditorPage";
import { GalleryPage } from "./pages/GalleryPage";

export function App() {
  return (
    <>
      <nav className={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/gallery">Gallery</Link>
      </nav>

      <Routes>
        <Route path="/" element={<EditorPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="*" element={<h1>404 - Not found</h1>} />
      </Routes>
    </>
  );
}
