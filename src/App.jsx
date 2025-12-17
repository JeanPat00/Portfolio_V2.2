import React, { useEffect, useState } from "react";
import "./App.css";

import i18n from "./assets/i18n";

import Header from "./sections/Header/Header.jsx";
import Startup from "./sections/Startup/Startup.jsx";
import About from "./sections/About/About.jsx";
import Projects, { ProjectDetail } from "./sections/Projects/Projects.jsx";
import Contact from "./sections/Contact/Contact.jsx";
import Footer from "./sections/Footer/Footer.jsx";

export default function App() {
  /* ---------- global state ---------- */
  const [lang, setLang] = useState("zh");
  const [theme, setTheme] = useState("light");

  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  const [entered, setEntered] = useState(false);

  const t = i18n[lang] || i18n.zh;

  /* ---------- theme side effect ---------- */
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  /* ---------- load project cards ---------- */
  useEffect(() => {
    try {
      const modules = import.meta.glob(
        "./sections/Projects/cards/*.js",
        { eager: true }
      );

      const list = Object.values(modules)
        .map((m) => m.default)
        .filter(Boolean)
        .sort((a, b) => (a.id ?? 0) - (b.id ?? 0));

      setProjects(list);
    } catch (err) {
      console.error("Failed to load project cards:", err);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }, []);

  /* ---------- helpers ---------- */
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  /* ---------- render ---------- */
  if (!entered) {
    return <Startup t={t} onEnter={() => setEntered(true)} />;
  }

  return (
    <>
      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        <About t={t} lang={lang} />

        {loading ? (
          <section className="section">
            <div className="container">{t.loading}</div>
          </section>
        ) : selected ? (
          <ProjectDetail
            project={selected}
            onBack={() => setSelected(null)}
            t={t}
            lang={lang}
          />
        ) : (
          <Projects
            projects={projects}
            onSelect={setSelected}
            t={t}
            lang={lang}
          />
        )}

        <Contact t={t} lang={lang} />
      </main>

      <Footer t={t} lang={lang} />
    </>
  );
}
