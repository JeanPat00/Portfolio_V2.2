import React, { useEffect, useRef, useState } from "react";

/**
 * DigitalControlDemo
 *
 * 交互式演示：双摆小车在离散 LQR 控制下的稳定效果（简化可视化版）。
 * This is a qualitative visualization inspired by the digital LQR + observer design
 * for the cart–double inverted pendulum system. It is not a full physics-accurate
 * simulator, but it shows how the controller gain influences the settling behavior.
 *
 * Props:
 *  - lang: "zh" | "en"
 *  - project: project card object (optional, reserved for future extensions)
 */
function DigitalControlDemo({ lang, project }) {
  const isEn = lang === "en";
  const canvasRef = useRef(null);

  // Controller "strength" slider: higher => stronger stabilization
  const [gain, setGain] = useState(1.0);
  // Disturbance strength applied when user clicks the "Kick pendulum" button
  const [disturbance, setDisturbance] = useState(0.3);

  const defaultZh =
    "该演示基于双摆小车离散 LQR + 观测器设计的思想，以简化模型展示控制增益变化对系统稳定性与收敛速度的影响。蓝色轨道表示小车位置，双摆通过两根连杆表示。当你改变控制增益或施加扰动时，可以观察倒立摆从偏离状态逐渐恢复到直立平衡的过程。";
  const defaultEn =
    "This demo is a qualitative visualization inspired by the discrete-time LQR + observer design for the cart–double inverted pendulum. It shows how the controller gain affects stability and settling speed. The cart moves on a horizontal track and two links represent the pendulums. By changing the controller gain or applying a disturbance, you can observe how the pendulums return to the upright equilibrium.";

  const description = isEn ? defaultEn : defaultZh;

  // State of the simplified system: [cart position, cart velocity, theta1, theta1_dot, theta2, theta2_dot]
  const stateRef = useRef({
    x: 0,
    xdot: 0,
    th1: 0.05, // small initial deviation (rad)
    th1dot: 0,
    th2: -0.03,
    th2dot: 0,
  });

  const lastTimeRef = useRef(null);

  // Apply an impulse disturbance to the pendulums
  const applyKick = () => {
    const s = stateRef.current;
    s.th1 += disturbance;
    s.th2 -= disturbance * 0.8;
    s.th1dot += disturbance * 0.5;
    s.th2dot -= disturbance * 0.4;
  };

  // Reset state to near-upright
  const resetSystem = () => {
    stateRef.current = {
      x: 0,
      xdot: 0,
      th1: 0.05,
      th1dot: 0,
      th2: -0.03,
      th2dot: 0,
    };
  };

  // Simple discrete-time dynamics inspired by a linearized cart–double pendulum model
  function stepDynamics(dt) {
    const s = stateRef.current;
    let { x, xdot, th1, th1dot, th2, th2dot } = s;

    // LQR-like control law (heuristic coefficients)
    const u =
      -gain *
      (2.0 * x +
        6.0 * th1 +
        3.0 * th2 +
        1.2 * xdot +
        1.0 * th1dot +
        0.8 * th2dot);

    // Very simplified second-order dynamics (not physically exact, but qualitatively reasonable)
    const cartMass = 1.0;
    const pendulumDamping = 0.4;

    const xddot = (u - 0.1 * xdot) / cartMass;
    const th1ddot = -8.0 * th1 + 0.5 * u - pendulumDamping * th1dot;
    const th2ddot = -5.0 * th2 + 0.3 * u - pendulumDamping * th2dot;

    // Semi-implicit Euler integration
    xdot += xddot * dt;
    x += xdot * dt;

    th1dot += th1ddot * dt;
    th1 += th1dot * dt;

    th2dot += th2ddot * dt;
    th2 += th2dot * dt;

    // Mild position damping to prevent runaway drift
    x *= 0.999;

    stateRef.current = { x, xdot, th1, th1dot, th2, th2dot };
  }

  // Draw cart and pendulums on canvas
  function drawScene() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    // Background (follow global theme)
    const isDark = document.body.getAttribute("data-theme") === "dark";
    ctx.fillStyle = isDark ? "#020617" : "#f8fafc";
    ctx.fillRect(0, 0, width, height);

    // Track
    const trackY = height * 0.75;
    ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.8)" : "rgba(71, 85, 105, 0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, trackY);
    ctx.lineTo(width - 20, trackY);
    ctx.stroke();

    const s = stateRef.current;
    const cartX = width / 2 + s.x * 120; // scale physical x to pixels
    const cartWidth = 60;
    const cartHeight = 22;

    // Cart body
    ctx.fillStyle = isDark ? "rgba(37, 99, 235, 0.95)" : "rgba(30, 64, 175, 0.9)";
    ctx.strokeStyle = isDark ? "rgba(15, 23, 42, 1)" : "rgba(148, 163, 184, 1)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(
      cartX - cartWidth / 2,
      trackY - cartHeight - 4,
      cartWidth,
      cartHeight,
      6
    );
    ctx.fill();
    ctx.stroke();

    // Wheels
    ctx.fillStyle = isDark ? "#0f172a" : "#0f172a";
    const wheelY = trackY - 4;
    [ -20, 20 ].forEach((dx) => {
      ctx.beginPath();
      ctx.arc(cartX + dx, wheelY, 5, 0, 2 * Math.PI);
      ctx.fill();
    });

    // Pendulum anchor point on top of cart
    const pivotX = cartX;
    const pivotY = trackY - cartHeight - 4;

    // Pendulum lengths (visual only)
    const L1 = 80;
    const L2 = 70;

    // First pendulum
    const th1 = s.th1; // rad
    const tip1X = pivotX + L1 * Math.sin(th1);
    const tip1Y = pivotY - L1 * Math.cos(th1);

    ctx.strokeStyle = isDark ? "rgba(248, 250, 252, 0.95)" : "rgba(15, 23, 42, 0.9)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(tip1X, tip1Y);
    ctx.stroke();

    ctx.fillStyle = isDark ? "rgba(248, 250, 252, 0.95)" : "rgba(15, 23, 42, 0.9)";
    ctx.beginPath();
    ctx.arc(tip1X, tip1Y, 5, 0, 2 * Math.PI);
    ctx.fill();

    // Second pendulum (attached to the first tip)
    const th2 = s.th2;
    const tip2X = tip1X + L2 * Math.sin(th2);
    const tip2Y = tip1Y - L2 * Math.cos(th2);

    ctx.strokeStyle = isDark ? "rgba(129, 140, 248, 0.95)" : "rgba(99, 102, 241, 0.9)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(tip1X, tip1Y);
    ctx.lineTo(tip2X, tip2Y);
    ctx.stroke();

    ctx.fillStyle = isDark ? "rgba(129, 140, 248, 0.95)" : "rgba(99, 102, 241, 0.9)";
    ctx.beginPath();
    ctx.arc(tip2X, tip2Y, 4, 0, 2 * Math.PI);
    ctx.fill();
  }

  // Animation loop
  useEffect(() => {
    const frameRef = { id: 0 };

    const animate = (timestamp) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = timestamp;
      }
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.03); // clamp dt
      lastTimeRef.current = timestamp;

      // Simulate and draw
      stepDynamics(dt);
      drawScene();

      frameRef.id = requestAnimationFrame(animate);
    };

    frameRef.id = requestAnimationFrame(animate);

    return () => {
      if (frameRef.id) cancelAnimationFrame(frameRef.id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gain]);

  return (
    <div className="scara-demo">
      <h5>
        {isEn
          ? "Digital LQR control of cart–double pendulum (demo)"
          : "双摆小车离散 LQR 控制效果演示（demo）"}
      </h5>

      <p className="scara-demo-text">{description}</p>

      <div className="scara-demo-controls">
        <label>
          {isEn ? "Controller gain scale" : "控制增益缩放"}:{" "}
          {gain.toFixed(2)}
          <input
            type="range"
            min="0.4"
            max="2.0"
            step="0.05"
            value={gain}
            onChange={(e) => setGain(parseFloat(e.target.value))}
          />
        </label>
        <label>
          {isEn ? "Kick strength" : "扰动强度"}: {disturbance.toFixed(2)}
          <input
            type="range"
            min="0.1"
            max="0.8"
            step="0.05"
            value={disturbance}
            onChange={(e) => setDisturbance(parseFloat(e.target.value))}
          />
        </label>
        <div className="demo-buttons" style={{ display: "flex", gap: "0.5rem" }}>
          <button type="button" onClick={applyKick}>
            {isEn ? "Kick pendulum" : "施加扰动"}
          </button>
          <button type="button" onClick={resetSystem}>
            {isEn ? "Reset" : "重置系统"}
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="scara-demo-canvas"
        width={360}
        height={220}
      />
    </div>
  );
}

export default DigitalControlDemo;
