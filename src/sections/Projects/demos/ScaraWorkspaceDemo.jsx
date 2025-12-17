import React, { useEffect, useRef, useState } from "react";

function ScaraWorkspaceDemo({ lang, project }) {
  const canvasRef = useRef(null);
  const [L1, setL1] = useState(0.5);
  const [L2, setL2] = useState(0.4);

  const isEn = lang === "en";

  // Default fallback text — if not provided in project card
  const defaultZh =
    "通过调整下方连杆长度参数，可以观察 SCARA 机械臂可达工作空间的变化。本演示使用 JavaScript 近似复现 MATLAB 中的工作空间可视化。";
  const defaultEn =
    "Adjust the link lengths below to see how the SCARA workspace changes. This JavaScript demo mimics the MATLAB workspace visualization.";

  const description = isEn
    ? (project && project.simDescription_en) || defaultEn
    : (project && project.simDescription_zh) || defaultZh;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    const isDark = document.body.getAttribute("data-theme") === "dark";

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = isDark ? "rgba(96, 165, 250, 0.9)" : "rgba(37, 99, 235, 0.85)";

    const centerX = width / 2;
    const centerY = height / 2;
    const maxReach = L1 + L2;
    const scale = (Math.min(width, height) * 0.4) / maxReach;

    const steps = 40;

    for (let i = 0; i < steps; i++) {
      const t1 = -Math.PI / 2 + (Math.PI * i) / (steps - 1);
      for (let j = 0; j < steps; j++) {
        const t2 = -Math.PI / 2 + (Math.PI * j) / (steps - 1);
        const x = L1 * Math.cos(t1) + L2 * Math.cos(t1 + t2);
        const y = L1 * Math.sin(t1) + L2 * Math.sin(t1 + t2);

        const px = centerX + x * scale;
        const py = centerY - y * scale;

        ctx.fillRect(px, py, 1.5, 1.5);
      }
    }

    ctx.strokeStyle = isDark
      ? "rgba(148, 163, 184, 0.7)"
      : "rgba(71, 85, 105, 0.5)";
    ctx.lineWidth = 1;
    ctx.strokeRect(
      centerX - maxReach * scale,
      centerY - maxReach * scale,
      2 * maxReach * scale,
      2 * maxReach * scale
    );
  }, [L1, L2]);

  return (
    <div className="scara-demo">
      <h5>
        {isEn
          ? "Interactive SCARA workspace (JS demo)"
          : "交互式 SCARA 工作空间演示（JS demo）"}
      </h5>

      <p className="scara-demo-text">{description}</p>

      <div className="scara-demo-controls">
        <label>
          L1 (m): {L1.toFixed(2)}
          <input
            type="range"
            min="0.3"
            max="0.7"
            step="0.05"
            value={L1}
            onChange={(e) => setL1(parseFloat(e.target.value))}
          />
        </label>

        <label>
          L2 (m): {L2.toFixed(2)}
          <input
            type="range"
            min="0.3"
            max="0.7"
            step="0.05"
            value={L2}
            onChange={(e) => setL2(parseFloat(e.target.value))}
          />
        </label>
      </div>

      <canvas
        ref={canvasRef}
        className="scara-demo-canvas"
        width={260}
        height={260}
      />
    </div>
  );
}

export default ScaraWorkspaceDemo;
