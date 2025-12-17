import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * EKF-SLAM Known-Obstacle Demo (2D top-down visualization)
 *
 * This is a lightweight qualitative demo, not a full numeric implementation of the report.
 * It illustrates:
 *  - A true robot trajectory in a known environment with fixed landmarks.
 *  - A noisy EKF-estimated trajectory, whose uncertainty level can be tuned.
 *
 * Props:
 *  - lang: "zh" | "en"
 *  - project: project card object (used for optional custom description fields)
 */
function EkfSlamKnownDemo({ lang, project }) {
  const canvasRef = useRef(null);
  const [noiseScale, setNoiseScale] = useState(0.3);

  const isEn = lang === "en";

  const defaultZh =
    "该演示基于已知地标位置与已知对应关系的 EKF-SLAM 场景：蓝色曲线为真实轨迹，橙色曲线表示加入噪声后的 EKF 估计轨迹，圆点为已知地标位置。通过调节滑块可以模拟控制和量测噪声大小变化对轨迹估计的影响。";
  const defaultEn =
    "This demo illustrates an EKF-SLAM scenario with known landmark positions and known correspondences: the blue curve shows the ground-truth trajectory, the orange curve shows a noisy EKF-estimated trajectory, and the dots are known landmarks. The slider controls the noise level, mimicking the effect of control and measurement noise on the estimate.";

  const description = isEn
    ? (project && project.simKnownDescription_en) || defaultEn
    : (project && project.simKnownDescription_zh) || defaultZh;

  // Simple synthetic world: landmarks and a rectangular path
  const world = useMemo(
    () => ({
      width: 10,
      height: 8,
      landmarks: [
        { x: 2, y: 2 },
        { x: 8, y: 2 },
        { x: 2, y: 6 },
        { x: 8, y: 6 }
      ]
    }),
    []
  );

  // Generate a simple rectangular true trajectory path
  function generateTruePath(stepsPerEdge = 40) {
    const pts = [];
    // bottom edge (left to right)
    for (let i = 0; i <= stepsPerEdge; i++) {
      pts.push({ x: 1 + (8 * i) / stepsPerEdge, y: 1 });
    }
    // right edge (bottom to top)
    for (let i = 1; i <= stepsPerEdge; i++) {
      pts.push({ x: 9, y: 1 + (6 * i) / stepsPerEdge });
    }
    // top edge (right to left)
    for (let i = 1; i <= stepsPerEdge; i++) {
      pts.push({ x: 9 - (8 * i) / stepsPerEdge, y: 7 });
    }
    // left edge (top to bottom)
    for (let i = 1; i <= stepsPerEdge; i++) {
      pts.push({ x: 1, y: 7 - (6 * i) / stepsPerEdge });
    }
    return pts;
  }

  const truePath = useMemo(() => generateTruePath(), []);

  // Generate a noisy "EKF estimate" of the path based on the true path
  function generateEstimatedPath(noise) {
    const est = [];
    let biasX = 0;
    let biasY = 0;
    truePath.forEach((p, idx) => {
      // Slowly varying bias + random jitter
      biasX += (Math.random() - 0.5) * noise * 0.06;
      biasY += (Math.random() - 0.5) * noise * 0.06;
      const jitterX = (Math.random() - 0.5) * noise * 0.4;
      const jitterY = (Math.random() - 0.5) * noise * 0.4;

      est.push({
        x: p.x + biasX + jitterX,
        y: p.y + biasY + jitterY
      });
    });
    return est;
  }

  const [estPath, setEstPath] = useState(() => generateEstimatedPath(noiseScale));

  // Regenerate estimated trajectory when noiseScale changes
  useEffect(() => {
    setEstPath(generateEstimatedPath(noiseScale));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noiseScale]);

  // Draw world, landmarks, and trajectories
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    // Draw background (follow global theme)
    const isDark = document.body.getAttribute("data-theme") === "dark";
    ctx.fillStyle = isDark ? "#020617" : "#f8fafc";
    ctx.fillRect(0, 0, width, height);

    // Helper: world -> canvas coordinates (with margin)
    const margin = 20;
    const scaleX = (width - 2 * margin) / world.width;
    const scaleY = (height - 2 * margin) / world.height;
    const scale = Math.min(scaleX, scaleY);

    const worldToCanvas = (x, y) => {
      const cx = margin + x * scale;
      const cy = height - (margin + y * scale); // invert y
      return { cx, cy };
    };

    // Draw world boundary
    const bottomLeft = worldToCanvas(0, 0);
    const topRight = worldToCanvas(world.width, world.height);
    ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.8)" : "rgba(71, 85, 105, 0.45)";
    ctx.lineWidth = 1;
    ctx.strokeRect(
      bottomLeft.cx,
      topRight.cy,
      Math.abs(topRight.cx - bottomLeft.cx),
      Math.abs(topRight.cy - bottomLeft.cy)
    );

    // Draw landmarks
    ctx.fillStyle = isDark ? "rgba(96, 165, 250, 0.95)" : "rgba(37, 99, 235, 0.9)";
    world.landmarks.forEach((lm) => {
      const { cx, cy } = worldToCanvas(lm.x, lm.y);
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, 2 * Math.PI);
      ctx.fill();
    });

    // Draw true path (blue)
    if (truePath.length > 1) {
      ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.9)" : "rgba(2, 132, 199, 0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      const first = worldToCanvas(truePath[0].x, truePath[0].y);
      ctx.moveTo(first.cx, first.cy);
      for (let i = 1; i < truePath.length; i++) {
        const pt = worldToCanvas(truePath[i].x, truePath[i].y);
        ctx.lineTo(pt.cx, pt.cy);
      }
      ctx.stroke();
    }

    // Draw estimated path (orange)
    if (estPath.length > 1) {
      ctx.strokeStyle = isDark ? "rgba(249, 115, 22, 0.9)" : "rgba(234, 88, 12, 0.95)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      const first = worldToCanvas(estPath[0].x, estPath[0].y);
      ctx.moveTo(first.cx, first.cy);
      for (let i = 1; i < estPath.length; i++) {
        const pt = worldToCanvas(estPath[i].x, estPath[i].y);
        ctx.lineTo(pt.cx, pt.cy);
      }
      ctx.stroke();
    }

    // Legend
    ctx.font = "11px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = isDark ? "#e5e7eb" : "#0f172a";

    const legendX = margin;
    const legendY = margin;

    ctx.fillText(
      isEn ? "Landmarks (known)" : "已知地标",
      legendX + 18,
      legendY + 3
    );
    ctx.fillText(
      isEn ? "True trajectory" : "真实轨迹",
      legendX + 18,
      legendY + 18
    );
    ctx.fillText(
      isEn ? "EKF estimate" : "EKF 估计轨迹",
      legendX + 18,
      legendY + 33
    );

    // Colored legend markers
    // landmarks
    ctx.fillStyle = isDark ? "rgba(96, 165, 250, 0.95)" : "rgba(37, 99, 235, 0.9)";
    ctx.beginPath();
    ctx.arc(legendX + 8, legendY, 4, 0, 2 * Math.PI);
    ctx.fill();
    // true path
    ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.9)" : "rgba(2, 132, 199, 0.9)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(legendX + 4, legendY + 14);
    ctx.lineTo(legendX + 12, legendY + 14);
    ctx.stroke();
    // est path
    ctx.strokeStyle = isDark ? "rgba(249, 115, 22, 0.9)" : "rgba(234, 88, 12, 0.95)";
    ctx.beginPath();
    ctx.moveTo(legendX + 4, legendY + 29);
    ctx.lineTo(legendX + 12, legendY + 29);
    ctx.stroke();
  }, [world, truePath, estPath, isEn, noiseScale]);

  return (
    <div className="scara-demo">
      <h5>
        {isEn
          ? "EKF-SLAM (known landmarks) – qualitative demo"
          : "EKF-SLAM（已知地标）二维可视化演示"}
      </h5>

      <p className="scara-demo-text">{description}</p>

      <div className="scara-demo-controls">
        <label>
          {isEn ? "Noise level:" : "噪声强度："} {noiseScale.toFixed(2)}
          <input
            type="range"
            min="0.1"
            max="1.5"
            step="0.05"
            value={noiseScale}
            onChange={(e) => setNoiseScale(parseFloat(e.target.value))}
          />
        </label>
      </div>

      <canvas
        ref={canvasRef}
        className="scara-demo-canvas"
        width={320}
        height={240}
      />
    </div>
  );
}

export default EkfSlamKnownDemo;
