import type { PointerEvent } from "react";

/**
 * Lets the user paint by pressing and dragging across the board.
 *
 * Pixels are found with `elementFromPoint` because, once the pointer is
 * captured, `event.target` stays the board instead of the pixel underneath.
 * Pixels must have a `data-pixel-index` attribute.
 */
export function usePointerPainting(onPaint: (index: number) => void) {
  function paintAtPoint(x: number, y: number) {
    const pixel = document
      .elementFromPoint(x, y)
      ?.closest<HTMLElement>("[data-pixel-index]");

    if (pixel) {
      onPaint(Number(pixel.dataset.pixelIndex));
    }
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    const isLeftButton = event.button === 0;
    if (!isLeftButton) {
      return;
    }

    // Keep receiving move events even if the pointer leaves the board.
    event.currentTarget.setPointerCapture(event.pointerId);
    paintAtPoint(event.clientX, event.clientY);
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const isLeftButtonDown = (event.buttons & 1) === 1;
    if (isLeftButtonDown) {
      paintAtPoint(event.clientX, event.clientY);
    }
  }

  return { onPointerDown, onPointerMove };
}
