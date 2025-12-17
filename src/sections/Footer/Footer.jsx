import React from "react";
import "./footer.css";

// sections/Footer/Footer.jsx
// 页脚

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">© {year} GeorgeLin · Portfolio</div>
    </footer>
  );
}
