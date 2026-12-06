import { useEffect, useState } from "react";

/**
 * Minimaler Router ohne Abhängigkeit: liest window.location.pathname und
 * reagiert auf Navigation über <Link> sowie Zurück/Vor im Browser.
 *
 * Die App kann unter einem Unterpfad laufen (GitHub Pages: /rechner-web/).
 * Seiten und Links arbeiten immer mit App-Pfaden wie "/werkzeuge/prozent";
 * der Unterpfad wird hier ergänzt bzw. entfernt.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function toHref(appPath: string): string {
  return `${BASE}${appPath}`;
}

function currentAppPath(): string {
  const p = window.location.pathname;
  const stripped = BASE && p.startsWith(BASE) ? p.slice(BASE.length) : p;
  return stripped === "" ? "/" : stripped.replace(/(.)\/$/, "$1");
}

export function navigate(appPath: string) {
  window.history.pushState({}, "", toHref(appPath));
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function usePath(): string {
  const [path, setPath] = useState(currentAppPath);
  useEffect(() => {
    const onChange = () => setPath(currentAppPath());
    window.addEventListener("popstate", onChange);
    return () => window.removeEventListener("popstate", onChange);
  }, []);
  return path;
}
