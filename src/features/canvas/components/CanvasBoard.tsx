import styles from "./styles.module.css";

export function CanvasBoard() {
  const PIXEL_COUNT = 255;


  function renderPixels() {
    const pixels = [];

    for (let i = 0; i <= PIXEL_COUNT; i++) {
      pixels.push(<div key={i} className={styles.pixel} />);
    }

    return pixels;
  }

  return <div className={styles.canvasBoard}>{renderPixels()}</div>;
}
