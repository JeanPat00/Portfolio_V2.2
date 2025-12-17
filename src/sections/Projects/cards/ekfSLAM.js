// Vite: auto-resolve images from src/assets for EKF-SLAM project
const ekfImageModules = import.meta.glob(
  "../../../assets/pics/ekfslam/*.{png,jpg,jpeg,webp,gif}",
  { eager: true, as: "url" }
);

const getEkfImage = (keyword) => {
  const hit = Object.entries(ekfImageModules).find(([p]) =>
    p.toLowerCase().includes(keyword.toLowerCase())
  );
  return hit ? hit[1] : "";
};

const ekfSLAM = {
    id: 2,
    // 项目标题（中英文）
    title: "EKF-SLAM：已知与未知地标对应关系",
    title_en: "EKF-SLAM: Known & Unknown Correspondences",

    // 副标题（中英文）
    subtitle: "扩展卡尔曼滤波 SLAM 算法与数据关联",
    subtitle_en: "Extended Kalman Filter SLAM and Data Association",

    // 项目简介（中英文）
    description:
        "本项目分别实现并对比了两种 EKF-SLAM 算法：一是地标位置与对应关系已知的 EKF 定位 / SLAM 基线算法，二是既不知道地标位置、又不知道量测对应关系的 EKF-SLAM 算法。项目从运动模型与量测模型推导入手，实现雅可比、滤波预测与更新、基于马氏距离的数据关联、新地标初始化，以及轨迹、误差与协方差矩阵等结果可视化。",
    description_en:
        "This project implements two EKF-based SLAM variants: (1) a baseline EKF localization / SLAM algorithm with known landmark positions and known correspondences, and (2) a full EKF-SLAM algorithm where both landmark positions and measurement correspondences are unknown. Starting from the motion and measurement models, the work derives the Jacobians, implements prediction and update steps, Mahalanobis-distance-based data association, new landmark initialization, and visualizes trajectories, estimation errors, and state covariance structures.",

    techStack: [
        "MATLAB",
        "Extended Kalman Filter",
        "Data Association",
        "Mahalanobis Distance",
        "Uncertainty Ellipses"
    ],
    category: "Autonomous Robots",
    period: "2024",

    links: {
        github: "",
        demo: ""
    },

    // 项目亮点（中文）
    highlights: [
        "推导差速机器人在连续时间与离散时间下的运动模型和量测模型，并计算对应的雅可比矩阵，用于 EKF 预测与更新步骤。",
        "实现地标位置与对应关系已知的 EKF 定位 / SLAM 算法，利用控制噪声与量测噪声建模，估计机器人轨迹并绘制真值与估计轨迹对比，以及量测似然随时间变化的曲线。",
        "实现地标位置与对应关系均未知的 EKF-SLAM 算法，使用马氏距离进行数据关联，根据阈值自动区分“已存在地标更新”与“新地标初始化”，并在线维护地标数量。",
        "对比分析两种算法在轨迹估计、地标位置估计、状态协方差结构以及位置误差曲线（RMSE）方面的表现，总结已知 / 未知对应关系对 SLAM 可观性与精度的影响。"
    ],

    // 项目亮点（英文）
    highlights_en: [
        "Derived the differential-drive robot motion and measurement models in continuous and discrete time and computed the associated Jacobians for the EKF prediction and update steps.",
        "Implemented an EKF localization / SLAM baseline with known landmark positions and known correspondences, modeling control and measurement noise to estimate the robot trajectory and plotting both true vs. estimated paths and the measurement likelihood over time.",
        "Implemented a full EKF-SLAM algorithm with unknown landmark positions and unknown correspondences, using the squared Mahalanobis distance for data association, applying a threshold to decide between updating existing landmarks and initializing new ones, and maintaining the number of landmarks online.",
        "Compared the two algorithms in terms of trajectory estimation, landmark position estimates, state covariance structure visualization), and position error curves (RMSE), and discussed how known vs. unknown correspondences affect SLAM observability and estimation accuracy."
    ]
    ,

    // 展示 EKF-SLAM 已知/未知对应关系实验结果的图片（中英文）
    images: [
        {
            src: getEkfImage("trajectory(known)"),
            alt: "已知障碍物位置下机器人轨迹规划",
            alt_en: "Robot trajectory under EKF-SLAM with known landmark positions",
            caption: "已知障碍物位置下基于EKF-SLAM算法的机器人轨迹结果",
            caption_en: "Robot trajectory result using EKF-SLAM with known landmark positions",
        },
        {
            src: getEkfImage("measurement_of_probability(known)"),
            alt: "已知障碍物位置下不确定性误差统计",
            alt_en: "Uncertainty and likelihood statistics under known-correspondence EKF-SLAM",
            caption: "已知障碍物位置下不确定性误差统计",
            caption_en: "Uncertainty and measurement-likelihood statistics under known correspondences",
        },
        {
            src: getEkfImage("trajectory(unknown)"),
            alt: "未知障碍物位置下机器人轨迹规划",
            alt_en: "Robot trajectory under EKF-SLAM with unknown landmark positions",
            caption: "未知障碍物位置下基于EKF-SLAM算法的机器人轨迹结果",
            caption_en: "Robot trajectory result using EKF-SLAM with unknown landmark positions and correspondences",
        },
        {
            src: getEkfImage("estimation_error(unknown)"),
            alt: "位置误差统计",
            alt_en: "Position estimation error statistics",
            caption: "未知障碍物位置情况下位置估算误差统计",
            caption_en: "Position estimation error statistics under unknown correspondences",
        }
    ]
};

export default ekfSLAM;