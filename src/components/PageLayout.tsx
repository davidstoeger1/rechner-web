import type { ReactNode } from "react";
import "./components.css";

type PageLayoutProps = {
  title: string;
  intro?: string;
  children: ReactNode;
};

/** Rahmen jeder Inhaltsseite: Überschrift, optionaler Einleitungstext, Inhalt in einer Karte. */
export function PageLayout({ title, intro, children }: PageLayoutProps) {
  return (
    <section className="page">
      <h1 className="page__title">{title}</h1>
      {intro && <p className="page__intro">{intro}</p>}
      <div className="page__card">{children}</div>
    </section>
  );
}
