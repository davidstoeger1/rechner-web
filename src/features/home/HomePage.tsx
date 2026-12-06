import { PageLayout } from "../../components/PageLayout";
import { Link } from "../../Link";
import { NAV } from "../../nav";

export function HomePage() {
  const tools = NAV.find((g) => g.group === "Werkzeuge")?.items ?? [];
  return (
    <PageLayout title="Rechner" intro="Kleine Werkzeuge für den Arbeitsalltag.">
      <p>Verfügbare Werkzeuge:</p>
      <ul>
        {tools.map((t) => (
          <li key={t.path}>
            <Link to={t.path}>{t.label}</Link>
          </li>
        ))}
      </ul>
    </PageLayout>
  );
}
