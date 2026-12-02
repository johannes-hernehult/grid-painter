import styles from "./ColorPicker.module.css";

const QUICK_COLORS = [
  { name: "Charcoal", value: "#222222" },
  { name: "Black", value: "#000000" },
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Yellow", value: "#facc15" },
  { name: "Green", value: "#22c55e" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#a855f7" },
];

interface ColorPickerProps {
  activeColor: string;
  onColorChange: (color: string) => void;
}

export function ColorPicker({ activeColor, onColorChange }: ColorPickerProps) {
  return (
    <div className={styles.colorPicker}>
      <div className={styles.quickColors} role="group" aria-label="Quick colors">
        {QUICK_COLORS.map(({ name, value }) => (
          <button
            key={value}
            type="button"
            aria-label={`Select ${name}`}
            aria-pressed={activeColor.toLowerCase() === value}
            title={name}
            className={styles.swatch}
            style={{ backgroundColor: value }}
            onClick={() => onColorChange(value)}
          />
        ))}
      </div>
    </div>
  );
}
