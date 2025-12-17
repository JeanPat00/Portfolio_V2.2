import React from "react";
import "./Header.css";
// Header.jsx
// 顶部导航栏组件

export default function Header({ t, lang, setLang, theme, toggleTheme }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <div className="logo-circle">GL</div>
          <div>
            <h1 className="brand-name">GeorgeLin</h1>
            <p className="brand-subtitle">
              Robotics &amp; Control · Trajectory Planning · Data Management
            </p>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#about">{t.navAbout}</a>
          <a href="#projects">{t.navProjects}</a>
          <a href="#contact">{t.navContact}</a>

          {/* 语言切换按钮 */}
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
          >
            {lang === "zh" ? "EN" : "中文"}
          </button>

          {/* 深浅色主题切换按钮 */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </nav>
      </div>
    </header>
  );
}