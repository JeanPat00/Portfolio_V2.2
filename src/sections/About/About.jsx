import React, { useRef, useState } from "react";
import "./about.css";

// About.jsx
// 关于我（原 Hero 区块）+ 证书展示

function Certificates({ t }) {
  const [open, setOpen] = useState(false);
  const stripRef = useRef(null);

  // Vite: resolve images from src/assets at build time (works in dev + build)
  const certModules = import.meta.glob(
    "../../assets/pics/certificates/*",
    { eager: true, as: "url" }
  );

  const getCertUrl = (basename) => {
    const hit = Object.entries(certModules).find(([p]) =>
      p.includes(`/certificates/${basename}.`)
    );
    return hit ? hit[1] : "";
  };

  const certificates = [
    {
      src: getCertUrl("cert1"),
      title: "FIFA Medical Diploma Certificate",
      desc: "Online Course · 2025",
    },
    {
      src: getCertUrl("cert2"),
      title: "IELTS result",
      desc: "Language Skills · 2025",
    },
  ];

  const scrollStrip = (direction) => {
    const el = stripRef.current;
    if (!el) return;
    const cardWidth = 260; // approximate width of one card
    el.scrollBy({
      left: direction * cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="cert-section">
      <button
        type="button"
        className="cert-toggle"
        onClick={() => setOpen(!open)}
      >
        <span>{t.certSectionTitle}</span>
        <span className="cert-toggle-text">
          {open ? t.certToggleHide : t.certToggleShow}
        </span>
      </button>
      {open && (
        <div className="cert-strip-wrapper">
          <button
            type="button"
            className="cert-arrow cert-arrow-left"
            onClick={() => scrollStrip(-1)}
          >
            ‹
          </button>
          <div className="cert-strip" ref={stripRef}>
            {certificates.map((cert, idx) => (
              <figure key={idx} className="cert-card">
                {cert.src ? (
                  <img src={cert.src} alt={cert.title} />
                ) : (
                  <div className="cert-missing">
                    Missing image: {cert.title}
                  </div>
                )}
                <figcaption>
                  <strong>{cert.title}</strong>
                  <br />
                  {cert.desc}
                </figcaption>
              </figure>
            ))}
          </div>
          <button
            type="button"
            className="cert-arrow cert-arrow-right"
            onClick={() => scrollStrip(1)}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}

export default function About({ t }) {
  return (
    <section id="about" className="section hero">
      <div className="container hero-inner">
        <div>
          <h2>{t.hi1}</h2>
          <h2>{t.hi2}</h2>
          <p className="hero-text">{t.heroLine1}</p>
          <p className="hero-text">{t.heroLine2}</p>
          <Certificates t={t} />
        </div>
        <div className="hero-highlight">
          <p>{t.directionsTitle}</p>
          <ul>
            <li>{t.dir1}</li>
            <li>{t.dir2}</li>
            <li>{t.dir3}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}