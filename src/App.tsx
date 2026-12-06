import { NAV } from "./nav";
import { ROUTES } from "./routes";
import { Link } from "./Link";
import { usePath } from "./router";
import { PageLayout } from "./components/PageLayout";

function NotFound() {
  return (
    <PageLayout title="Seite nicht gefunden">
      <Link to="/">Zur Startseite</Link>
    </PageLayout>
  );
}

export function App() {
  const path = usePath();
  const Page = ROUTES[path] ?? NotFound;
  return (
    <>
      <header className="app-header">
        <p className="app-header__title">Rechner</p>
      </header>
      <div className="app-shell">
        <nav className="app-nav" aria-label="Hauptmenü">
          {NAV.map((group) => (
            <div key={group.group}>
              <p className="app-nav__group">{group.group}</p>
              <ul className="app-nav__list">
                {group.items.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="app-nav__link"
                      aria-current={item.path === path ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <main className="app-main">
          <Page />
        </main>
      </div>
    </>
  );
}
