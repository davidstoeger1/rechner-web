import "./components.css";

type ResultBoxProps = {
  label: string;
  value: string;
};

/** Hervorgehobene Ergebnisanzeige; wird für Screenreader angekündigt. */
export function ResultBox({ label, value }: ResultBoxProps) {
  return (
    <output className="result" aria-live="polite">
      <span className="result__label">{label}</span>
      <span className="result__value">{value}</span>
    </output>
  );
}
