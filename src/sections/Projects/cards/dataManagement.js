// Vite: auto-resolve images from src/assets for Data Management project (dev + build)
const dmImageModules = import.meta.glob(
  "../../../assets/pics/dataManagement/*.{png,jpg,jpeg,webp,gif}",
  { eager: true, as: "url" }
);

const getDmImage = (filename) => {
  const hit = Object.entries(dmImageModules).find(([p]) =>
    p.toLowerCase().endsWith(`/datamanagement/${filename.toLowerCase()}`)
  );
  return hit ? hit[1] : "";
};

const dataManagement = {
    id: 4,

    // 标题（中英文）
    title: "基于 SQL 的银行欺诈检测系统",
    title_en: "SQL-Driven Bank Fraud Detection System",

    // 副标题（中英文）
    subtitle: "关系型数据库 + Flask 仪表盘的数据管理实践",
    subtitle_en: "Relational database design with a Flask-based analytics dashboard",

    // 项目简介（中英文）
    description:
        "本项目基于 Kaggle 平台的信用卡交易SQL数据库构建银行欺诈检测系统。我们在 MySQL 中设计规范化的关系模式，建模客户、账户、银行卡、交易、欺诈规则与告警等实体；通过 Python 脚本实现数据清洗与批量导入，并在数据库端编写存储过程和触发器，用于执行规则驱动的欺诈检测。前端采用 Flask 搭建 Web 仪表盘，支持登录鉴权、交易与告警浏览，以及基于 matplotlib/seaborn 的可视化分析，用条形图、饼图和热力图展示欺诈率、告警分布和高风险城市等关键指标。",
    description_en:
        "This Data Management course project implements a SQL-driven bank fraud detection system using a real-world credit card transaction dataset from Kaggle. A normalized MySQL schema models customers, accounts, credit cards, transactions, fraud rules, and alerts. Python-based ingestion scripts load and preprocess the dataset, ensuring referential integrity. On the database side, stored procedures and triggers implement rule-based fraud detection, while a Flask web application provides authentication, alert management, and visualization of fraud trends via matplotlib and seaborn charts such as fraud vs. legit distributions, alert breakdowns, and high-risk cities.",

    techStack: [
        "MySQL",
        "SQL Stored Procedures",
        "Python",
        "Flask",
        "Pandas",
        "Matplotlib / Seaborn"
    ],

    category: "Data Management",
    period: "2025",

    links: {
        github: "https://github.com/Xwei00022/fraud-detection-system.git",
        demo: ""
    },

    // 项目亮点（中文）
    highlights: [
        "基于 Kaggle 信用卡交易数据设计 ER 图和第三范式(3NF) 的关系模式，建模 Customers、Accounts、CreditCards、Transactions、FraudRules、FraudAlerts 等核心实体，并通过主外键约束维护参照完整性。",
        "使用 Python + Pandas 编写数据导入模块，从 CSV 批量加载 28 万条交易记录，自动生成客户与账户等模拟数据，并将特征映射到事务表中。",
        "在 MySQL 中实现存储过程 RunFraudDetection 和相关触发器，以规则引擎方式执行 SQL 条件（如高金额交易、异常时间段、重复尝试等），在 FraudAlerts 表中生成多级严重程度的告警记录。",
        "搭建基于 Flask 的 Web 仪表盘，实现登录鉴权、交易与告警列表、条件过滤和分页查询，并通过 matplotlib/seaborn 生成欺诈 vs 正常交易柱状图、告警状态/规则/严重等级分布饼图与柱状图，以及高风险账户和高风险城市排行榜。",
        "结合数据管理课程内容对模式优化进行分析，提出将 V1–V28 等高维特征垂直拆分到 TransactionFeatures 表、为高频查询添加复合索引 (is_fraud, transaction_time) 和 (status, alert_date) 等方案，以提升查询性能与可维护性。",
        "在项目中反思和纠正 AI 生成 SQL 的局限，例如不合理的数据类型选择导致数值截断、JOIN 逻辑错误导致记录丢失等，通过手动调试和日志分析确保欺诈检测流程可解释、可审计。"
    ],

    // 项目亮点（英文）
    highlights_en: [
        "Designed an ER model and a fully normalized (3NF/BCNF) relational schema for a bank fraud detection system, modeling customers, accounts, credit cards, transactions, fraud rules, and fraud alerts with primary/foreign key constraints to maintain referential integrity.",
        "Implemented a Python + Pandas ingestion pipeline to load 280k+ credit card transactions from CSV, generate synthetic customer and account records, and map anonymized features into the Transactions table.",
        "Developed MySQL stored procedures and triggers (e.g., RunFraudDetection) to execute rule-based fraud detection directly inside the database, flagging suspicious transactions and populating the FraudAlerts table with severity levels.",
        "Built a Flask web dashboard that supports user authentication, transaction and alert browsing with filtering and pagination, and dynamic visualizations (fraud vs. legit ratio, alert status and rule breakdowns, severity distribution, top risky accounts and cities) using matplotlib and seaborn.",
        "Proposed schema-level optimizations such as vertically partitioning high-dimensional feature columns (V1–V28) into a TransactionFeatures table and adding composite indexes like (is_fraud, transaction_time) and (status, alert_date) to speed up analytical queries and dashboard rendering.",
        "Critically evaluated the limitations of AI-generated SQL and Python code, fixing issues such as inappropriate numeric data types causing truncation and incorrect JOIN logic that produced empty results, thereby emphasizing the importance of human validation for correctness and data quality."
    ],

    // 项目图片（中英文）
    images: [
        {
            src: getDmImage("entities.png"),
            alt: "银行欺诈检测系统的核心实体关系",
            alt_en: "Core entities of the bank fraud detection system",
            caption: "Customers、Accounts、Cards、Transactions、FraudRules 等主要实体的关系结构示意图",
            caption_en: "Entity structure showing Customers, Accounts, Cards, Transactions, FraudRules and their relationships"
        },
        {
            src: getDmImage("er_diagram.png"),
            alt: "数据库 ER 模型图",
            alt_en: "ER model of the fraud detection database",
            caption: "欺诈检测数据库的 ER 模型，展示第三范式规范化设计与主外键关联",
            caption_en: "ER diagram showing 3NF-normalized schema and primary/foreign key relationships"
        },
        {
            src: getDmImage("transaction_Amount_Distribution.png"),
            alt: "交易金额分布图",
            alt_en: "Transaction amount distribution",
            caption: "通过直方图展示正常交易与欺诈交易的金额分布差异",
            caption_en: "Histogram illustrating distribution differences between legitimate and fraudulent transactions"
        },
        {
            src: getDmImage("alert_severty.png"),
            alt: "告警严重等级分布图",
            alt_en: "Alert severity distribution",
            caption: "数据库规则引擎生成不同严重等级的欺诈告警数量统计",
            caption_en: "Distribution of fraud alert severity levels generated by the SQL rule engine"
        },
        {
            src: getDmImage("fraud_alerts_by_status.png"),
            alt: "告警状态分布图",
            alt_en: "Fraud alert status distribution",
            caption: "展示告警的处理状态（未处理、处理中、已解决）分布情况",
            caption_en: "Visualization of alert statuses including unresolved, in-progress, and resolved alerts"
        },
        {
            src: getDmImage("correlation_Heatmap_for_High-amount_Transactions.png"),
            alt: "高金额交易特征相关性热力图",
            alt_en: "Correlation heatmap of high-amount transaction features",
            caption: "对高金额交易的特征相关性进行分析，用于识别潜在欺诈信号",
            caption_en: "Correlation heatmap for high-value transaction features used to identify potential fraud patterns"
        }
    ]
};

export default dataManagement;