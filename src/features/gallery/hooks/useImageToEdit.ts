import { useLocation } from "react-router";
import { isPixelArray, type Pixel } from "../../canvas";

/** What the gallery passes through router state when editing an image. */
export interface EditNavigationState {
  pixels: Pixel[];
  imageIndex: number;
}

function isEditNavigationState(value: unknown): value is EditNavigationState {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const { pixels, imageIndex } = value as Partial<EditNavigationState>;

  return (
    isPixelArray(pixels) &&
    typeof imageIndex === "number" &&
    Number.isInteger(imageIndex) &&
    imageIndex >= 0
  );
}

/** Returns the image the user chose to edit, or null when starting fresh. */
export function useImageToEdit(): EditNavigationState | null {
  const { state } = useLocation();
  return isEditNavigationState(state) ? state : null;
}
