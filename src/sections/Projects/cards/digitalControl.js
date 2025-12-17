// Vite: auto-resolve images from src/assets for this project (works in dev + build)
const dcImageModules = import.meta.glob(
  "../../../assets/pics/digitalControl/*.{png,jpg,jpeg,webp,gif}",
  { eager: true, as: "url" }
);

const dcImages = Object.entries(dcImageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url]) => {
    const file = path.split("/").pop() || "";
    return {
      src: url,
      alt: `Digital control figure: ${file}`,
      caption: "",
      alt_en: `Digital control figure: ${file}`,
      caption_en: "",
    };
  });

const digitalControl = {
    id: 3,

    // 标题（中英文）
    title: "双摆小车数字控制系统",
    title_en: "Digital Control of a Cart–Double Inverted Pendulum System",

    // 副标题（中英文）
    subtitle: "基于状态空间的离散 LQR + 观测器设计",
    subtitle_en: "State-space discrete LQR with observer and integral action",

    // 项目简介（中英文）
    description:
        "本项目针对小车携带两级倒立摆，即2-DOF，系统，利用拉格朗日法推导非线性动力学模型，在直立平衡点附近进行小角度线性化，并采用零阶保持（ZOH）将连续系统离散化。在此基础上设计离散状态反馈控制器、积分环节以及Luenberger观测器，实现小车位置和双摆角度的稳定控制与参考轨迹跟踪，并通过极点分析与鲁棒性仿真验证闭环性能。",
    description_en:
        "This project focuses on a cart–double inverted pendulum (2‑DOF) system. The nonlinear dynamics are derived via the Euler–Lagrange formulation, linearized around the upright equilibrium, and discretized using Zero-Order Hold (ZOH) to obtain a discrete-time state-space model. On top of this model, a stabilizing state-feedback controller is designed using pole placement and discrete-time LQR, augmented with integral action for zero steady-state tracking error. A Luenberger observer is then designed to provide full-state estimates, enabling an output-feedback controller whose performance is evaluated through simulations of closed-loop stability, animation of the cart–pendulum motion, and robustness tests under parameter variations and disturbances.",

    images: dcImages,

    techStack: [
        "MATLAB",
        "Control System Toolbox",
        "State-Space Modeling",
        "Zero-Order Hold Discretization",
        "Discrete LQR",
        "Observer Design"
    ],

    category: "Control",
    period: "2025",

    links: {
        github: "",
        demo: ""
    },

    // 项目亮点（中文）
    highlights: [
        "使用拉格朗日方法推导双摆小车的非线性运动方程，显式构造惯性矩阵 M(q)、重力项 G(q) 和输入矩阵 B，并在直立平衡点处进行小角度线性化，得到连续时间状态空间模型。",
        "采用零阶保持方法将连续系统离散化，计算离散状态矩阵 G、H，并在离散域下分别实现极点配置与离散 LQR 设计，对比不同闭环极点位置与权重矩阵 Q、R 对响应速度与控制能量的影响。",
        "通过扩维构造积分状态，基于增广系统 (A_aug, B_aug, Q_aug, R) 设计带积分作用的离散 LQR 控制器，实现小车位置参考输入的零稳态误差跟踪。",
        "基于离散模型设计 Luenberger 全状态观测器，利用 pole placement 将观测器极点放在闭环极点的约 4–5 倍速度处，并将观测器与状态反馈组合为输出反馈控制器，仿真验证双摆从较大初始偏移逐渐收敛到直立平衡状态。",
        "在 MATLAB 中开展闭环极点分布分析与鲁棒性测试，通过改变小车质量、摆长和施加外部冲击等方式，评估 LQR 控制在参数摄动和外部扰动下的稳定性，并讨论 Kalman 滤波、执行器饱和与硬件在环仿真等潜在改进方向。"
    ],

    // 项目亮点（英文）
    highlights_en: [
        "Derived the nonlinear dynamics of the cart–double inverted pendulum using the Euler–Lagrange method, explicitly forming the inertia matrix M(q), gravity vector G(q), and input matrix B, and then linearized the system about the upright equilibrium to obtain a continuous-time state-space model.",
        "Discretized the continuous model via Zero-Order Hold (ZOH), computed the discrete-time state matrices (G, H), and designed both pole-placement and discrete-time LQR state-feedback controllers, comparing how different closed-loop pole locations and Q/R weightings affect response speed and control effort.",
        "Augmented the system with an integral error state and applied discrete-time LQR to the augmented model (A_aug, B_aug, Q_aug, R), achieving zero steady-state error in tracking the cart position reference.",
        "Designed a discrete-time Luenberger full-state observer, placing observer poles roughly 4–5 times faster than the closed-loop poles, and combined the observer with the state-feedback law to form an output-feedback controller that stabilizes the double inverted pendulum from relatively large initial deviations.",
        "Performed closed-loop eigenvalue analysis and robustness simulations in MATLAB by varying cart mass, pendulum lengths, and injecting impulse disturbances, evaluating how well the LQR controller maintains stability and discussing potential improvements such as Kalman filtering, actuator saturation handling, and hardware-in-the-loop implementation."
    ],

    // MATLAB 代码片段（核心离散 LQR + 积分 + 观测器仿真循环）
    code: `%% Discrete-time LQR with integral action and observer for cart + double inverted pendulum
Ts = 0.01;
sys_c = ss(A, B, C, D);
sys_d = c2d(sys_c, Ts, 'zoh');
Ad = sys_d.A; Bd = sys_d.B; Cd = sys_d.C; Dd = sys_d.D;

% Augmented system for integral action (track cart position)
Aa = [Ad, zeros(size(Ad,1),1);
      -Cd(1,:), 1];
Ba = [Bd;
      0];

Qa = blkdiag(Q, 10);   % penalize integral error
Ra = R;

% Discrete-time LQR on augmented system
Ka = dlqr(Aa, Ba, Qa, Ra);
K  = Ka(:,1:end-1);    % state-feedback gains
Ki = Ka(:,end);        % integral gain

% Observer design: place observer poles faster than closed-loop poles
p_cl  = eig(Ad - Bd*K);
p_obs = 0.8 * p_cl;    % 20% closer to origin in z-plane
L     = place(Ad', Cd', p_obs).';

% Simulation
N    = 1000;
x    = x0;             % true state
xhat = x0;             % estimated state
eInt = 0;              % integral of tracking error
r    = r_ref;          % reference trajectory for cart position

for k = 1:N-1
    y   = Cd * x;              % measured output
    err = r(k) - y(1);         % position tracking error
    eInt = eInt + err;         % update integral state

    % Output-feedback control using estimated state
    u = -K * xhat - Ki * eInt;

    % True system evolution
    x = Ad * x + Bd * u;

    % Observer update
    xhat = Ad * xhat + Bd * u + L * (y - Cd * xhat);
end`
};

export default digitalControl;