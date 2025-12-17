// Vite: auto-resolve images from src/assets for Trajectory (MDP / Value Iteration) project
const trajImageModules = import.meta.glob(
  "../../../assets/pics/trajectory/*.{png,jpg,jpeg,webp,gif}",
  { eager: true, as: "url" }
);

const trajImages = Object.entries(trajImageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url]) => {
    const file = path.split("/").pop() || "";
    return {
      src: url,
      alt: `Trajectory planning result: ${file}`,
      caption: "",
      alt_en: `Trajectory planning result: ${file}`,
      caption_en: "",
    };
  });

const trajectory = {
    id: 5,

    // 标题（中英文）
    title: "最优路径规划：不确定运动下的价值迭代",
    title_en: "Optimal Path Planning: Value Iteration under Motion Uncertainty",

    // 副标题（中英文）
    subtitle: "基于 MDP 的机器人网格世界策略优化",
    subtitle_en: "MDP-based optimal policy for a grid-world robot",

    // 项目简介（中英文）
    description:
        "本项目利用离散时间马尔可夫决策过程（MDP）和价值迭代算法求解在不确定运动下的最优路径规划问题。机器人在一个具有奖励/惩罚的网格环境中移动，每次执行动作时存在一定概率误执行其他可行动作（例如 15% 的错误执行概率）。通过构建奖励矩阵、可行动作集合以及状态转移概率，对每个网格单元迭代计算价值函数，并提取最优控制策略，从而得到从起始位置到目标位置的最优路径。",
    description_en:
        "This project formulates the robot navigation task as a discrete-time Markov Decision Process (MDP) and applies the value iteration algorithm to compute an optimal path under motion uncertainty. The robot moves in a grid-world with rewards and penalties assigned to each cell, and at every time step there is a fixed probability (e.g., 15% per admissible action) that the robot executes a different action than the intended one. By constructing the reward matrix, admissible action sets, and stochastic transition model, the algorithm iteratively updates the value function for each cell and extracts the optimal policy that guides the robot from the initial state to the goal.",

    images: trajImages,

    techStack: [
        "MATLAB",
        "Markov Decision Process (MDP)",
        "Value Iteration Algorithm",
        "Stochastic Optimal Control"
    ],

    category: "Autonomous Robots",
    period: "2025",

    links: {
        github: "",
        demo: ""
    },

    // 项目亮点（中文）
    highlights: [
        "将机器人网格世界建模为马尔可夫决策过程，手动构建奖励矩阵 R 以及禁止/终止状态集合，对应课程给定的环境配置。",
        "在存在动作不确定性的情况下，为每个状态枚举可行动作并计算期望回报，迭代更新价值函数直至收敛。例如：正确动作以 0.7 执行，其他可行动作以 0.15 执行",
        "从收敛后的价值函数中提取最优控制策略，用箭头指示每个网格单元的最优行动方向，并在 MATLAB 中可视化最优路径与价值分布。",
        "分析不同折扣因子和误执行概率对最优价值函数和策略稳定性的影响，理解在不确定运动下最优控制与代价权衡的关系。"
    ],

    // 项目亮点（英文）
    highlights_en: [
        "Formulated the grid-world navigation task as an MDP, manually building the reward matrix R and specifying forbidden and terminal states according to the course environment.",
        "Handled motion uncertainty where the intended action is executed with probability 0.7 and other admissible actions with probability 0.15, enumerating admissible actions in each state and computing expected returns to iteratively update the value function until convergence.",
        "Extracted the optimal control policy from the converged value function, using arrows to indicate the best move in each cell and visualizing both the optimal path and the value distribution in MATLAB.",
        "Studied how different discount factors and mis-execution probabilities affect the optimal value function and policy stability, gaining insight into optimal control trade-offs under uncertain motion."
    ],

    // 代码片段（可在详情页展示的 MATLAB 核心循环示例）
    code: `%% Value Iteration for Grid-World with Motion Uncertainty
rows = 5; cols = 4;
gamma = 0.9;
actions = [-1 0; 1 0; 0 1; 0 -1]; % up, down, right, left
num_actions = size(actions, 1);

V = zeros(rows, cols);
V(~valid) = NaN;       
threshold = 1e-3;
delta = inf;

while delta > threshold
    V_old = V;
    delta = 0;
    for r = 1:rows
        for c = 1:cols
            if valid(r,c) == 0 || ismember([r c], terminal, 'rows')
                continue;
            end

            best_val = -inf;

            admissible = [];
            for a = 1:num_actions
                nr = r + actions(a,1);
                nc = c + actions(a,2);
                if nr >= 1 && nr <= rows && nc >= 1 && nc <= cols && valid(nr,nc)
                    admissible(end+1) = a;
                end
            end

            for a = admissible
                val = 0;
                p_main = 0.7;
                p_others = 0.15;
                others = setdiff(admissible, a);

                nr = r + actions(a,1);
                nc = c + actions(a,2);
                val = val + p_main * (R(nr,nc) + gamma * V_old(nr,nc));

                for b = others
                    nr2 = r + actions(b,1);
                    nc2 = c + actions(b,2);
                    val = val + p_others * (R(nr2,nc2) + gamma * V_old(nr2,nc2));
                end

                best_val = max(best_val, val);
            end

            delta = max(delta, abs(best_val - V(r,c)));
            V(r,c) = best_val;
        end
    end
end`
};

export default trajectory;