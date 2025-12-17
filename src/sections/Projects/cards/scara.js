// Vite: auto-resolve images from src/assets for SCARA project (dev + build)
const scaraImageModules = import.meta.glob(
  "../../../assets/pics/scara/*.{png,jpg,jpeg,webp,gif}",
  { eager: true, as: "url" }
);

const getScaraImage = (filename) => {
  const hit = Object.entries(scaraImageModules).find(([p]) =>
    p.toLowerCase().endsWith(`/scara/${filename.toLowerCase()}`)
  );
  return hit ? hit[1] : "";
};

const scara = {
    id: 1,
    title: "SCARA 机器人机械臂设计",
    title_en: "SCARA Robotic Manipulator Design",
    subtitle: "4-DOF SCARA robotic arm for dashboard electronic assembly",
    description:
        "本项目为课程项目，设计了一套适用于汽车仪表盘电子元件装配的 4-DOF SCARA 机械臂。完整过程涵盖真实车间环境建模、运动学分析、势场法路径规划与避障，以及基于 Euler–Lagrange 的动力学建模与逆动力学控制，并通过 MATLAB 全流程仿真验证。",
    description_en:
        "This course project designs a 4-DOF SCARA robotic arm for assembling electronic components on vehicle dashboards. The work covers realistic workspace modeling, kinematic analysis, potential-field-based path planning and obstacle avoidance, as well as Euler–Lagrange-based dynamic modeling and inverse dynamics control, all validated in MATLAB simulations.",
    techStack: [
        "MATLAB",
        "Robotics Toolbox",
        "Forward / Inverse Kinematics",
        "Jacobian",
        "Euler–Lagrange Dynamics",
        "Potential Field Path Planning"
    ],
    category: "Robotics",
    period: "2024",
    links: {
        github: "", // 如果你有仓库可以填
        demo: ""
    },
    highlights: [
        "Step 1 – 真实装配场景与工作空间建模：搭建 4m × 3m × 2m 的汽车仪表盘装配车间环境，引入工具柜、控制台、临时工位等障碍物，确定 SCARA 机器人底座位置与可达工作区域。",
        "Step 2 – SCARA 运动学与雅可比分析：推导 4-DOF SCARA 的前向与逆向运动学方程，构造雅可比矩阵实现关节空间与笛卡尔空间速度映射，分析奇异位置与可达性。",
        "Step 3 – 势场法路径规划与避障：基于人工势场法构建吸引势和排斥势函数，在二维与三维工作空间中规划末端执行器从起点到目标点的无碰撞轨迹，并对路径进行可视化。",
        "Step 4 – 动力学建模与逆动力学控制：使用 Euler–Lagrange 方法推导质量矩阵 D(q)、Coriolis/离心项 C(q, q̇) 与重力项 G(q)，实现逆动力学控制器并利用 MATLAB 仿真验证期望轨迹跟踪性能与控制力矩响应。"
    ],
    highlights_en: [
        "Step 1 – Workspace and environment modeling: Built a 4m × 3m × 2m automotive dashboard assembly cell with obstacles (tool cabinet, control desk, temporary station) and defined the SCARA base location and reachable region.",
        "Step 2 – SCARA kinematics and Jacobian analysis: Derived closed-form forward and inverse kinematics for the 4-DOF SCARA and constructed the Jacobian to map joint velocities to Cartesian velocities and study singularities.",
        "Step 3 – Potential-field path planning and obstacle avoidance: Formulated attractive and repulsive potential fields and generated collision-free end-effector trajectories in 2D/3D, with MATLAB visualisation.",
        "Step 4 – Dynamic modeling and inverse dynamics control: Used the Euler–Lagrange approach to derive D(q), C(q, q̇) and G(q), and implemented an inverse dynamics controller, simulating trajectory tracking performance and torque responses in MATLAB."
    ],
    // 仿真说明文字（中英文）
    simDescription_zh:
        "通过调整下方连杆长度参数，可以观察 SCARA 机械臂可达工作空间的变化。本演示使用 JavaScript 近似复现 MATLAB 中的工作空间可视化。",
    simDescription_en:
        "Adjust the link lengths below to see how the SCARA workspace changes. This JavaScript demo mimics the MATLAB workspace visualization.",

    // 对应的前端仿真组件路径
    demoPath: "/public/demos/ScaraWorkspaceDemo.jsx",

    // MATLAB 代码片段（示例：工作空间/运动学可视化）
    code: `%% SCARA Manipulator Kinematics & Workspace (Simplified Example)
            L1 = 0.5; % link 1 length (m)
            L2 = 0.4; % link 2 length (m)

            theta1 = linspace(-pi/2, pi/2, 100);
            theta2 = linspace(-pi/2, pi/2, 100);

            [TH1, TH2] = meshgrid(theta1, theta2);
            Px = L1*cos(TH1) + L2*cos(TH1 + TH2);
            Py = L1*sin(TH1) + L2*sin(TH1 + TH2);

            figure;
            plot(Px(:), Py(:), '.');
            axis equal;
            grid on;
            xlabel('X (m)');
            ylabel('Y (m)');
            title('SCARA Workspace (Simplified)');`,
    // 运行效果图（注意这些路径要和 public 下的文件对应）
    images: [
        {
            src: getScaraImage("workspace.jpg"),
            alt: "SCARA机械臂工作环境",
            alt_en: "SCARA workspace environment (hand‑drawn)",
            caption: "手绘版SCARA机械臂工作空间障碍物分布示意图",
            caption_en: "Hand‑drawn SCARA workspace and obstacle layout",
        },
        {
            src: getScaraImage("avoiding_obstacle.png"),
            alt: "SCARA机械臂可达工作空间",
            alt_en: "SCARA reachable workspace visualization",
            caption: "SCARA 机械臂末端可达工作空间与障碍物分布示意图",
            caption_en: "End-effector reachable workspace and obstacle layout"
        },
        {
            src: getScaraImage("path_planning_algo.jpg"),
            alt: "SCARA机械臂运行轨迹",
            alt_en: "SCARA trajectory simulation",
            caption: "在动力学控制下跟踪的末端轨迹仿真",
            caption_en: "End-effector trajectory tracking under dynamic control"
        },
        {
            src: getScaraImage("potential_field.png"),
            alt: "势场模拟",
            alt_en: "Potential field visualization",
            caption: "势场规划仿真",
            caption_en: "Simulation of potential-field-based planning"
        },
        {
            src: getScaraImage("path_planning_with_force.jpg"),
            alt: "SCARA轨迹规划",
            alt_en: "SCARA path planning",
            caption: "基于势场法规划并在动力学控制下跟踪的末端轨迹仿真",
            caption_en: "Trajectory planned via potential field and tracked under dynamic control"
        }
    ]
};

export default scara;