import { useState, type FormEvent } from "react";
import { Button } from "../../components/Button";
import { PageLayout } from "../../components/PageLayout";
import { ResultBox } from "../../components/ResultBox";
import { TextField } from "../../components/TextField";
import { formatCents, parseAmount, subtractCents } from "./minus";

type Errors = { a?: string; b?: string };

export function MinusPage() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const x = parseAmount(a);
    const y = parseAmount(b);
    setErrors({
      a: x instanceof Error ? x.message : undefined,
      b: y instanceof Error ? y.message : undefined,
    });
    if (x instanceof Error || y instanceof Error) {
      setResult(null);
      return;
    }
    setResult(formatCents(subtractCents(x, y)));
  }

  return (
    <PageLayout
      title="Minus"
      intro="Zieht die zweite Zahl von der ersten ab. Erlaubt sind negative Zahlen und bis zu 2 Nachkommastellen."
    >
      <form onSubmit={onSubmit} noValidate>
        <div className="form-grid">
          <TextField
            id="a"
            label="Zahl 1"
            inputMode="decimal"
            value={a}
            onChange={(e) => setA(e.target.value)}
            error={errors.a}
          />
          <TextField
            id="b"
            label="Zahl 2"
            inputMode="decimal"
            value={b}
            onChange={(e) => setB(e.target.value)}
            error={errors.b}
          />
        </div>
        <Button type="submit">Berechnen</Button>
        {result !== null && <ResultBox label="Ergebnis" value={result} />}
      </form>
    </PageLayout>
  );
}
