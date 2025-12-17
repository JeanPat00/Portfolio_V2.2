import React, { useEffect, useMemo, useState } from "react";

/**
 * OptimalPathPlanningDemo
 *
 * 可视化：在有运动不确定性的网格世界中，使用价值迭代算法计算最优策略，
 * 并通过滑块动态调整折扣因子 gamma 和正确执行动作概率 pCorrect。
 *
 * Props:
 *  - lang: "zh" | "en"
 *  - project: 对应的项目卡片对象（可选，用于扩展描述）
 */
function OptimalPathPlanningDemo({ lang, project }) {
  const isEn = lang === "en";

  const isDark = document.body.getAttribute("data-theme") === "dark";

  const [gamma, setGamma] = useState(0.9); // 折扣因子
  const [pCorrect, setPCorrect] = useState(0.8); // 正确执行动作的概率
  const [valueGrid, setValueGrid] = useState([]);
  const [policyGrid, setPolicyGrid] = useState([]);
  const [minV, setMinV] = useState(0);
  const [maxV, setMaxV] = useState(1);

  const defaultZh =
    "该演示将网格世界中的机器人导航建模为 MDP，使用价值迭代算法计算最优策略。通过调节折扣因子 γ 和正确执行动作的概率 p，可以观察每个格子价值函数和最优动作方向的变化。";
  const defaultEn =
    "This demo models grid-world robot navigation as an MDP and uses value iteration to compute the optimal policy. By adjusting the discount factor γ and the probability of executing the intended action, you can observe how the state values and optimal actions change.";

  const description = isEn
    ? (project && project.simDescription_en) || defaultEn
    : (project && project.simDescription_zh) || defaultZh;

  // 简单的 5x4 网格世界示例（与课程作业类似，但略作简化）
  const { rows, cols, R, terminals } = useMemo(
    () => ({
      rows: 5,
      cols: 4,
      // 奖励矩阵：NaN 表示墙或不可进入单元
      R: [
        [NaN, 0, NaN, 0],
        [NaN, -3, -2, -1],
        [-4, -2, -1, -1],
        [-2, -5, -2, -1],
        [NaN, 20, -1, 0]
      ],
      // 终止状态（例如到达目标 +20 或大负奖励状态）
      terminals: [[4, 1]]
    }),
    []
  );

  const isWall = (r, c) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return true;
    return Number.isNaN(R[r][c]);
  };

  const isTerminal = (r, c) => {
    return terminals.some(([tr, tc]) => tr === r && tc === c);
  };

  // 价值迭代函数，返回 V 和最优策略 π
  function runValueIteration(gammaParam, pCorrectParam) {
    const actions = [
      { name: "U", dr: -1, dc: 0 },
      { name: "D", dr: 1, dc: 0 },
      { name: "R", dr: 0, dc: 1 },
      { name: "L", dr: 0, dc: -1 }
    ];

    let V = Array.from({ length: rows }, () => Array(cols).fill(0));

    // 初始化：墙格和终止状态设为各自的奖励值
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (isWall(r, c)) {
          V[r][c] = NaN;
        } else if (isTerminal(r, c)) {
          V[r][c] = R[r][c];
        } else {
          V[r][c] = 0;
        }
      }
    }

    const maxIter = 80;
    const threshold = 1e-3;

    for (let iter = 0; iter < maxIter; iter++) {
      let delta = 0;
      const V_old = V.map((row) => row.slice());

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (isWall(r, c) || isTerminal(r, c)) continue;

          // 枚举当前格子的可行动作
          const admissible = [];
          for (let a = 0; a < actions.length; a++) {
            const nr = r + actions[a].dr;
            const nc = c + actions[a].dc;
            if (!isWall(nr, nc)) admissible.push(a);
          }

          if (admissible.length === 0) continue;

          let bestVal = -Infinity;

          admissible.forEach((a) => {
            const actionIndex = a;
            const others = admissible.filter((idx) => idx !== actionIndex);

            const pMain = pCorrectParam;
            const pOthers = others.length > 0 ? (1 - pMain) / others.length : 0;

            let qVal = 0;

            // 执行目标动作
            const mainAct = actions[actionIndex];
            let nr = r + mainAct.dr;
            let nc = c + mainAct.dc;
            if (isWall(nr, nc)) {
              nr = r;
              nc = c;
            }
            qVal +=
              pMain * (R[nr][nc] + gammaParam * (isTerminal(nr, nc) ? 0 : V_old[nr][nc]));

            // 执行其它可行动作
            others.forEach((b) => {
              const otherAct = actions[b];
              let nr2 = r + otherAct.dr;
              let nc2 = c + otherAct.dc;
              if (isWall(nr2, nc2)) {
                nr2 = r;
                nc2 = c;
              }
              qVal +=
                pOthers *
                (R[nr2][nc2] + gammaParam * (isTerminal(nr2, nc2) ? 0 : V_old[nr2][nc2]));
            });

            if (qVal > bestVal) {
              bestVal = qVal;
            }
          });

          delta = Math.max(delta, Math.abs(bestVal - V_old[r][c]));
          V[r][c] = bestVal;
        }
      }

      if (delta < threshold) break;
    }

    // 从收敛后的 V 中提取最优策略
    const policy = Array.from({ length: rows }, () => Array(cols).fill(""));

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (isWall(r, c)) {
          policy[r][c] = "#"; // 墙
          continue;
        }
        if (isTerminal(r, c)) {
          policy[r][c] = "*"; // 终止状态
          continue;
        }

        const admissible = [];
        for (let a = 0; a < actions.length; a++) {
          const nr = r + actions[a].dr;
          const nc = c + actions[a].dc;
          if (!isWall(nr, nc)) admissible.push(a);
        }
        if (admissible.length === 0) {
          policy[r][c] = ".";
          continue;
        }

        let bestVal = -Infinity;
        let bestAction = admissible[0];

        admissible.forEach((a) => {
          const actionIndex = a;
          const others = admissible.filter((idx) => idx !== actionIndex);

          const pMain = pCorrectParam;
          const pOthers = others.length > 0 ? (1 - pMain) / others.length : 0;

          let qVal = 0;

          const mainAct = actions[actionIndex];
          let nr = r + mainAct.dr;
          let nc = c + mainAct.dc;
          if (isWall(nr, nc)) {
            nr = r;
            nc = c;
          }
          qVal +=
            pMain * (R[nr][nc] + gammaParam * (isTerminal(nr, nc) ? 0 : V[nr][nc]));

          others.forEach((b) => {
            const otherAct = actions[b];
            let nr2 = r + otherAct.dr;
            let nc2 = c + otherAct.dc;
            if (isWall(nr2, nc2)) {
              nr2 = r;
              nc2 = c;
            }
            qVal +=
              pOthers * (R[nr2][nc2] + gammaParam * (isTerminal(nr2, nc2) ? 0 : V[nr2][nc2]));
          });

          if (qVal > bestVal) {
            bestVal = qVal;
            bestAction = actionIndex;
          }
        });

        policy[r][c] = actions[bestAction].name;
      }
    }

    // 计算用于着色的最小/最大价值
    let minVal = Infinity;
    let maxVal = -Infinity;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = V[r][c];
        if (!Number.isNaN(v)) {
          if (v < minVal) minVal = v;
          if (v > maxVal) maxVal = v;
        }
      }
    }

    return { V, policy, minVal, maxVal };
  }

  useEffect(() => {
    const { V, policy, minVal, maxVal } = runValueIteration(gamma, pCorrect);
    setValueGrid(V);
    setPolicyGrid(policy);
    setMinV(minVal);
    setMaxV(maxVal);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gamma, pCorrect]);

  // 根据价值为格子上色（低值偏红，高值偏绿）
  function getCellStyle(v, isWallCell, isTerminalCell) {
    if (isWallCell) {
      return {
        backgroundColor: isDark ? "#020617" : "#e2e8f0",
        border: `1px solid ${isDark ? "#1f2937" : "#cbd5e1"}`,
        color: isDark ? "#64748b" : "#475569"
      };
    }
    if (isTerminalCell) {
      return {
        backgroundColor: isDark ? "#0f766e" : "#14b8a6",
        border: `1px solid ${isDark ? "#14b8a6" : "#0f766e"}`,
        color: isDark ? "#ecfeff" : "#052e2b",
        fontWeight: 600
      };
    }

    if (Number.isNaN(v) || !Number.isFinite(v) || maxV === minV) {
      return {
        backgroundColor: isDark ? "#0b1220" : "#f1f5f9",
        border: `1px solid ${isDark ? "#1f2937" : "#cbd5e1"}`,
        color: isDark ? "#e5e7eb" : "#0f172a"
      };
    }

    const t01 = (v - minV) / (maxV - minV);
    const r = Math.round(239 + (34 - 239) * t01); // from red 239 to green 34
    const g = Math.round(68 + (197 - 68) * t01);
    const b = Math.round(68 + (94 - 68) * t01);

    return {
      backgroundColor: `rgb(${r}, ${g}, ${b})`,
      border: `1px solid ${isDark ? "#1f2937" : "rgba(15, 23, 42, 0.15)"}`,
      color: isDark ? "#f9fafb" : "#0f172a"
    };
  }

  const arrowForAction = (a) => {
    switch (a) {
      case "U":
        return "↑";
      case "D":
        return "↓";
      case "L":
        return "←";
      case "R":
        return "→";
      case "*":
        return "★";
      case "#":
        return "■";
      default:
        return "·";
    }
  };

  return (
    <div className="scara-demo">
      <h5>
        {isEn
          ? "Optimal policy under motion uncertainty (value iteration demo)"
          : "不确定运动下最优策略的价值迭代演示"}
      </h5>

      <p className="scara-demo-text">{description}</p>

      <div className="scara-demo-controls">
        <label>
          γ ({isEn ? "discount factor" : "折扣因子"}): {gamma.toFixed(2)}
          <input
            type="range"
            min="0.5"
            max="0.99"
            step="0.01"
            value={gamma}
            onChange={(e) => setGamma(parseFloat(e.target.value))}
          />
        </label>
        <label>
          {isEn ? "P(correct action)" : "正确执行动作的概率"}: {pCorrect.toFixed(2)}
          <input
            type="range"
            min="0.5"
            max="0.95"
            step="0.01"
            value={pCorrect}
            onChange={(e) => setPCorrect(parseFloat(e.target.value))}
          />
        </label>
      </div>

      <div
        className="opp-grid"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 70px)`,
          gridAutoRows: "70px",
          gap: "6px",
          marginTop: "0.75rem"
        }}
      >
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => {
            const v = valueGrid[r]?.[c];
            const pol = policyGrid[r]?.[c] || "";
            const wallCell = isWall(r, c);
            const terminalCell = isTerminal(r, c);

            const style = getCellStyle(v, wallCell, terminalCell);

            return (
              <div
                key={`${r}-${c}`}
                className="opp-cell"
                style={{
                  ...style,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "0.5rem",
                  fontSize: "0.75rem"
                }}
              >
                <div style={{ fontSize: "1.2rem", marginBottom: "0.1rem" }}>
                  {arrowForAction(pol)}
                </div>
                {!wallCell && (
                  <div style={{ opacity: 0.9 }}>
                    {Number.isFinite(v) ? v.toFixed(1) : ""}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default OptimalPathPlanningDemo;
