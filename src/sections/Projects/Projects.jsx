// sections/Projects/Projects.jsx
// 项目列表 + 项目详情

import React, { useEffect, useRef, useState } from "react";
import ScaraWorkspaceDemo from "./demos/ScaraWorkspaceDemo.jsx";
import EkfSlamKnownDemo from "./demos/ekfSlamDemo.jsx";
import DigitalControlDemo from "./demos/digitalControlDemo.jsx";
import OptimalPathPlanningDemo from "./demos/OptimalPathPlanningDemo.jsx";
import "./projects.css";

function ProjectCard({ project, onSelect, lang }) {
  const isEn = lang === "en";
  const title = isEn && project.title_en ? project.title_en : project.title;
  const subtitle =
    isEn && project.subtitle_en ? project.subtitle_en : project.subtitle;
  const description =
    isEn && project.description_en
      ? project.description_en
      : project.description;

  const hasImages = project.images && project.images.length > 0;

  const galleryRef = useRef(null);
  const [paused, setPaused] = useState(false);

  // Auto-scroll the preview strip (real scrollLeft), pause on hover / interaction.
  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    if (!hasImages) return;

    el.scrollLeft = 0;

    const canScroll = () =>
      project.images &&
      project.images.length > 1 &&
      el.scrollWidth > el.clientWidth + 2;

    let rafId = 0;
    let lastTs = 0;

    const speedPxPerSec = 28; // gentle, portfolio-style
    const tick = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = ts - lastTs;
      lastTs = ts;

      if (!paused && canScroll()) {
        const dx = (speedPxPerSec * dt) / 1000;

        const half = el.scrollWidth / 2;
        const next = el.scrollLeft + dx;

        // Seamless marquee: when we pass the first copy, wrap back by half.
        if (next >= half) {
          el.scrollLeft = next - half;
        } else {
          el.scrollLeft = next;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [paused, hasImages]);

  return (
    <section className="ff-project-section" onClick={() => onSelect(project)}>
      {hasImages && (
        <div className="ff-project-gallery">
          <div
            className="ff-project-gallery-strip"
            ref={galleryRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {[...project.images.slice(0, 6), ...project.images.slice(0, 6)].map(
              (img, idx) => {
                const altText =
                  isEn && img.alt_en ? img.alt_en : img.alt || title;
                return (
                  <figure key={idx} className="ff-project-image-frame">
                    <img src={img.src} alt={altText} />
                  </figure>
                );
              }
            )}
          </div>
        </div>
      )}

      <div className="ff-project-meta">
        <div className="ff-project-meta-left">
          <p className="ff-project-label">Project</p>
          <h3 className="ff-project-title">
            {title}
            {subtitle && (
              <>
                <br />
                <span className="ff-project-title-sub">{subtitle}</span>
              </>
            )}
          </h3>
          {project.category && (
            <p className="ff-project-tag">{project.category}</p>
          )}
          {project.period && <p className="ff-project-period">{project.period}</p>}
        </div>

        <div className="ff-project-meta-right">
          {description && <p className="ff-project-summary">{description}</p>}
          <button
            type="button"
            className="ff-project-cta"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
          >
            {lang === "en" ? "See project →" : "查看项目 →"}
          </button>
        </div>
      </div>
    </section>
  );
}

// 项目列表视图（外部用 <Projects />）
function Projects({ projects, onSelect, t, lang }) {
  if (!projects || projects.length === 0) {
    return (
      <section id="projects" className="section ff-projects-section">
        <div className="container">
          <div className="ff-divider" />
          <div className="section-header ff-projects-header">
            <h2>{t.projectSectionTitle}</h2>
            <p className="section-desc">
              暂无项目，请检查项目数据是否已正确导入或加载。
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="section ff-projects-section">
      <div className="container">
        <div className="ff-divider" />
        <div className="ff-projects-list">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onSelect={onSelect} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

// 项目详情视图（外部用 <ProjectDetail />）
function ProjectDetail({ project, onBack, t, lang }) {
  if (!project) return null;

  const isEn = lang === "en";
  const titleText = isEn && project.title_en ? project.title_en : project.title;
  const subtitleText =
    isEn && project.subtitle_en ? project.subtitle_en : project.subtitle;
  const description =
    isEn && project.description_en ? project.description_en : project.description;
  const highlights =
    isEn && project.highlights_en && project.highlights_en.length
      ? project.highlights_en
      : project.highlights;

  const stripRef = useRef(null);

  const scrollStrip = (direction) => {
    const el = stripRef.current;
    if (!el) return;
    const cardWidth = 260;
    el.scrollBy({ left: direction * cardWidth, behavior: "smooth" });
  };

  return (
    <section id="projects" className="section ff-detail-section">
      <div className="container">
        <button className="ff-detail-back" type="button" onClick={onBack}>
          {t.backToList}
        </button>

        <header className="ff-detail-hero">
          <div className="ff-detail-hero-main">
            <p className="ff-project-label">Project</p>
            <h1 className="ff-detail-title">{titleText}</h1>
            {subtitleText && <p className="ff-detail-subtitle">{subtitleText}</p>}
          </div>
          <div className="ff-detail-hero-meta">
            {project.category && (
              <div className="ff-detail-meta-block">
                <h3>{isEn ? "Category" : "项目类型"}</h3>
                <p>{project.category}</p>
              </div>
            )}
            {project.period && (
              <div className="ff-detail-meta-block">
                <h3>{isEn ? "Period" : "时间"}</h3>
                <p>{project.period}</p>
              </div>
            )}
          </div>
        </header>

        <div className="ff-detail-body">
          <div className="ff-detail-body-main">
            {description && (
              <>
                <h3 className="ff-detail-section-title">{t.summaryTitle}</h3>
                <p className="ff-detail-description">{description}</p>
              </>
            )}

            {project.techStack && project.techStack.length > 0 && (
              <>
                <h3 className="ff-detail-section-title">{t.techStackTitle}</h3>
                <div className="project-tech-stack">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            )}

            {highlights && highlights.length > 0 && (
              <div className="ff-detail-highlights">
                <h3 className="ff-detail-section-title">{t.highlightsTitle}</h3>
                <ul>
                  {highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.code && (
              <>
                <h3 className="ff-detail-section-title">{t.codeTitle}</h3>
                <pre className="code-block">
                  <code>{project.code}</code>
                </pre>
              </>
            )}
          </div>
        </div>

        {project.images && project.images.length > 0 && (
          <section className="ff-detail-gallery">
            <div className="ff-detail-gallery-header">
              <h3 className="ff-detail-section-title">{t.imagesTitle}</h3>
            </div>
            <div className="ff-detail-strip-wrapper">
              <button
                type="button"
                className="ff-detail-arrow ff-detail-arrow-left"
                onClick={() => scrollStrip(-1)}
              >
                ‹
              </button>
              <div className="ff-detail-strip" ref={stripRef}>
                {project.images.map((img, idx) => {
                  const altText = isEn && img.alt_en ? img.alt_en : img.alt || "";
                  const captionText =
                    isEn && img.caption_en ? img.caption_en : img.caption;

                  return (
                    <figure
                      key={idx}
                      className={
                        project.id === 4
                          ? "ff-detail-image-frame dm-image-item"
                          : "ff-detail-image-frame"
                      }
                    >
                      <img src={img.src} alt={altText} />
                      {captionText && (
                        <figcaption className="ff-detail-image-caption">
                          {captionText}
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
              <button
                type="button"
                className="ff-detail-arrow ff-detail-arrow-right"
                onClick={() => scrollStrip(1)}
              >
                ›
              </button>
            </div>
          </section>
        )}

        {project.id === 1 && (
          <>
            <h3 className="ff-detail-section-title">{t.scaraSimTitle}</h3>
            <ScaraWorkspaceDemo lang={lang} project={project} />
          </>
        )}

        {project.id === 2 && (
          <>
            <h3 className="ff-detail-section-title">
              {isEn
                ? "EKF-SLAM Simulation (known landmarks)"
                : "EKF-SLAM 已知地标仿真"}
            </h3>
            <EkfSlamKnownDemo lang={lang} project={project} />
          </>
        )}

        {project.id === 3 && (
          <>
            <h3 className="ff-detail-section-title">
              {isEn ? "Digital control demo" : "数字控制仿真演示"}
            </h3>
            <DigitalControlDemo lang={lang} project={project} />
          </>
        )}

        {project.id === 5 && (
          <>
            <h3 className="ff-detail-section-title">
              {isEn ? "Value iteration demo" : "价值迭代动态演示"}
            </h3>
            <OptimalPathPlanningDemo lang={lang} project={project} />
          </>
        )}

        <section className="ff-detail-links">
          <h3 className="ff-detail-section-title">{t.linksTitle}</h3>
          <div className="project-links">
            {project.links && project.links.github && (
              <a
                className="project-link-btn"
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            )}
            {project.links && project.links.demo && (
              <a
                className="project-link-btn"
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
              >
                Demo
              </a>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}

export default Projects;
export { ProjectDetail };
