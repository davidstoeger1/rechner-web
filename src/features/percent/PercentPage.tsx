import { useState, type FormEvent } from "react";
import { Button } from "../../components/Button";
import { PageLayout } from "../../components/PageLayout";
import { ResultBox } from "../../components/ResultBox";
import { TextField } from "../../components/TextField";
import { formatNumber, parseNumber, percentOf } from "./percent";

type Errors = { percent?: string; base?: string };

export function PercentPage() {
  const [percent, setPercent] = useState("");
  const [base, setBase] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const p = parseNumber(percent);
    const b = parseNumber(base);
    const next: Errors = {
      percent: p instanceof Error ? p.message : undefined,
      base: b instanceof Error ? b.message : undefined,
    };
    setErrors(next);
    if (p instanceof Error || b instanceof Error) {
      setResult(null);
      return;
    }
    setResult(formatNumber(percentOf(p, b)));
  }

  return (
    <PageLayout title="Prozent" intro="Berechnet, wie viel ein Prozentsatz von einem Grundwert ist.">
      <form onSubmit={onSubmit} noValidate>
        <div className="form-grid">
          <TextField
            id="percent"
            label="Prozentsatz (%)"
            inputMode="decimal"
            value={percent}
            onChange={(e) => setPercent(e.target.value)}
            error={errors.percent}
          />
          <TextField
            id="base"
            label="Grundwert"
            inputMode="decimal"
            value={base}
            onChange={(e) => setBase(e.target.value)}
            error={errors.base}
          />
        </div>
        <Button type="submit">Berechnen</Button>
        {result !== null && <ResultBox label="Prozentwert" value={result} />}
      </form>
    </PageLayout>
  );
}
