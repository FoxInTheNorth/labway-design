/* ===== 首页 v6 模拟数据（含搜索增强） ===== */

// 数据集列表
var datasetOptions = [
    { label: '泛癌基因组-转录组-蛋白组联合数据集', value: 'ds1' },
    { label: '肺癌患者登记数据集', value: 'ds2' },
    { label: '实体瘤免疫治疗数据集', value: 'ds3' }
];

// 平台级 KPI
var kpiData = {
    patients: 822,
    samples: 7624,
    cohorts: 12,
    diseases: 9,
    files: '1.93 G',
    completeness: 92
};

// 快捷操作
var quickActions = [
    { label: '导入数据', desc: '上传多组学文件并创建数据集', icon: 'ph-upload-simple', bgColor: 'rgba(197,40,92,0.1)', color: 'var(--life-red)', action: 'import' },
    { label: '新建队列', desc: '创建科研队列与纳排条件', icon: 'ph-plus-circle', bgColor: 'rgba(21,94,239,0.1)', color: '#1558ef', action: 'cohort' },
    { label: '数据探索', desc: '按条件筛选与检索数据', icon: 'ph-magnifying-glass', bgColor: 'rgba(5,150,105,0.1)', color: '#059669', action: 'explore' },
    { label: '统计分析', desc: '队列数据统计与可视化', icon: 'ph-chart-line-up', bgColor: 'rgba(124,58,237,0.1)', color: '#7c3aed', action: 'stats' }
];

// 全平台活动日志
var recentActivity = [
    { user: '张医生', action: '锁定了队列「肺癌免疫治疗」', time: '10 分钟前', type: 'followup' },
    { user: '系统', action: '完成了文件导入（12个VCF文件）', time: '30 分钟前', type: 'data' },
    { user: '李主任', action: '创建了新队列「胃癌靶向治疗」', time: '2 小时前', type: 'config' },
    { user: '王协调员', action: '审核通过了4名患者入组', time: '3 小时前', type: 'enroll' },
    { user: '赵研究员', action: '申请了队列「乳腺癌」的成员权限', time: '昨天 16:30', type: 'member' },
    { user: '系统', action: '自动筛查完成，发现2名新匹配患者', time: '昨天 08:00', type: 'data' }
];

// 工具箱
var toolboxItems = [
    { label: '操作手册', icon: 'ph-book-open' },
    { label: '数据字典', icon: 'ph-book' },
    { label: 'API文档', icon: 'ph-code' },
    { label: '系统公告', icon: 'ph-megaphone' }
];

// 个人化数据
var personalData = {
    user: { name: '张主任', avatar: 'ZP', department: '临床科研中心', role: 'PI' },
    todoList: [
        { title: '入组审核：肺癌免疫治疗队列', sub: '3名患者待审核', count: 3, color: 'red', countColor: '#dc2626' },
        { title: '随访提醒：泛癌基因组学队列', sub: '本周需完成5例随访', count: 5, color: 'orange', countColor: '#d97706' },
        { title: '权限审批：王明申请研究员角色', sub: '来自临床研究部', count: 1, color: 'blue', countColor: '#2563eb' }
    ],
    qualityMetrics: [
        { label: '基因组覆盖率', value: 92 },
        { label: '转录组完整率', value: 87 },
        { label: '蛋白组匹配率', value: 76 },
        { label: '临床数据完整', value: 94 }
    ],
    myCohorts: [
        { name: '肺癌免疫治疗队列', role: 'PI', status: 'open', statusText: '入组中', count: 187 },
        { name: '泛癌基因组学队列', role: 'Co-PI', status: 'followup', statusText: '随访中', count: 342 },
        { name: '乳腺癌内分泌队列', role: '研究员', status: 'locked', statusText: '已锁定', count: 156 }
    ],
    privateDatasets: [
        { id: 'pd1', name: '肺腺癌新辅助治疗队列（未发表）', patients: 48, created: '2026-03-15', status: '进行中' },
        { id: 'pd2', name: '结直肠癌免疫标志物研究', patients: 23, created: '2026-01-08', status: '数据收集中' }
    ]
};

// ===== ECharts 图表数据 =====

var bodyPartData = {
    categories: ['肺', '乳腺', '胃', '结直肠', '肝', '胰腺', '甲状腺', '前列腺', '卵巢', '膀胱'],
    values: [286, 152, 98, 87, 65, 42, 36, 28, 18, 10],
    positions: {
        '肺': { x: 50, y: 28 },
        '乳腺': { x: 50, y: 38 },
        '胃': { x: 45, y: 45 },
        '结直肠': { x: 50, y: 52 },
        '肝': { x: 40, y: 42 },
        '胰腺': { x: 48, y: 47 },
        '甲状腺': { x: 50, y: 18 },
        '前列腺': { x: 50, y: 62 },
        '卵巢': { x: 45, y: 58 },
        '膀胱': { x: 50, y: 58 }
    }
};

var omicsData = [
    { name: '基因组（WGS）', value: 3840 },
    { name: '转录组（RNA-seq）', value: 2156 },
    { name: '蛋白组（质谱）', value: 1205 },
    { name: '表观组（甲基化）', value: 423 }
];

var whoDiseaseData = {
    name: '全部肿瘤',
    children: [
        {
            name: '肺癌', value: 286,
            children: [
                { name: '非小细胞肺癌', value: 210 },
                { name: '小细胞肺癌', value: 52 },
                { name: '其他', value: 24 }
            ]
        },
        {
            name: '乳腺癌', value: 152,
            children: [
                { name: 'Luminal型', value: 78 },
                { name: 'HER2阳性', value: 38 },
                { name: '三阴性', value: 36 }
            ]
        },
        {
            name: '消化系统肿瘤', value: 250,
            children: [
                { name: '胃癌', value: 98 },
                { name: '结直肠癌', value: 87 },
                { name: '肝癌', value: 65 }
            ]
        },
        {
            name: '泌尿生殖系统', value: 86,
            children: [
                { name: '前列腺癌', value: 28 },
                { name: '膀胱癌', value: 10 },
                { name: '卵巢癌', value: 18 },
                { name: '胰腺癌', value: 42 }
            ]
        },
        {
            name: '内分泌肿瘤', value: 36,
            children: [
                { name: '甲状腺癌', value: 36 }
            ]
        },
        {
            name: '其他', value: 12,
            children: [
                { name: '肉瘤', value: 5 },
                { name: '神经内分泌瘤', value: 4 },
                { name: '其他罕见肿瘤', value: 3 }
            ]
        }
    ]
};

var whoDetailData = {
    '肺癌': {
        total: 286,
        gender: [{ name: '男', value: 186 }, { name: '女', value: 100 }],
        ageGroups: [
            { name: '<40', value: 12 }, { name: '40-49', value: 28 },
            { name: '50-59', value: 72 }, { name: '60-69', value: 108 },
            { name: '70-79', value: 52 }, { name: '≥80', value: 14 }
        ],
        survival: [
            { name: '1年生存率', value: 72 },
            { name: '3年生存率', value: 38 },
            { name: '5年生存率', value: 22 }
        ],
        stages: [
            { name: 'I期', value: 42 }, { name: 'II期', value: 68 },
            { name: 'III期', value: 108 }, { name: 'IV期', value: 68 }
        ]
    },
    '乳腺癌': {
        total: 152,
        gender: [{ name: '女', value: 148 }, { name: '男', value: 4 }],
        ageGroups: [
            { name: '<30', value: 5 }, { name: '30-39', value: 18 },
            { name: '40-49', value: 42 }, { name: '50-59', value: 48 },
            { name: '60-69', value: 28 }, { name: '≥70', value: 11 }
        ],
        survival: [
            { name: '1年生存率', value: 95 },
            { name: '3年生存率', value: 82 },
            { name: '5年生存率', value: 72 }
        ],
        stages: [
            { name: 'I期', value: 38 }, { name: 'II期', value: 56 },
            { name: 'III期', value: 42 }, { name: 'IV期', value: 16 }
        ]
    },
    '消化系统肿瘤': {
        total: 250,
        gender: [{ name: '男', value: 158 }, { name: '女', value: 92 }],
        ageGroups: [
            { name: '<40', value: 15 }, { name: '40-49', value: 32 },
            { name: '50-59', value: 68 }, { name: '60-69', value: 82 },
            { name: '70-79', value: 40 }, { name: '≥80', value: 13 }
        ],
        survival: [
            { name: '1年生存率', value: 68 },
            { name: '3年生存率', value: 42 },
            { name: '5年生存率', value: 28 }
        ],
        stages: [
            { name: 'I期', value: 30 }, { name: 'II期', value: 55 },
            { name: 'III期', value: 98 }, { name: 'IV期', value: 67 }
        ]
    }
};

var defaultDetail = {
    total: 100,
    gender: [{ name: '男', value: 55 }, { name: '女', value: 45 }],
    ageGroups: [
        { name: '<40', value: 10 }, { name: '40-49', value: 18 },
        { name: '50-59', value: 28 }, { name: '60-69', value: 26 },
        { name: '70-79', value: 13 }, { name: '≥80', value: 5 }
    ],
    survival: [
        { name: '1年生存率', value: 75 },
        { name: '3年生存率', value: 48 },
        { name: '5年生存率', value: 30 }
    ],
    stages: [
        { name: 'I期', value: 20 }, { name: 'II期', value: 30 },
        { name: 'III期', value: 32 }, { name: 'IV期', value: 18 }
    ]
};

var activityIconMap = {
    config: 'ph-gear-six',
    enroll: 'ph-user-plus',
    followup: 'ph-lock',
    data: 'ph-database',
    member: 'ph-user'
};

// ===== 搜索增强数据 =====

var geneAutocompleteList = [
    'EGFR', 'KRAS', 'TP53', 'BRAF', 'PIK3CA', 'APC', 'RB1', 'PTEN', 'HER2', 'ALK',
    'ROS1', 'RET', 'MET', 'FGFR1', 'FGFR2', 'FGFR3', 'MAP2K1', 'MAPK1', 'NRAS',
    'ATM', 'BRCA1', 'BRCA2', 'CTLA4', 'PD-L1', 'TERT', 'IDH1', 'IDH2',
    'KIT', 'FLT3', 'JAK2', 'CDKN2A', 'VHL', 'SMAD4', 'ARID1A', 'FBXW7'
];

var mockGeneResults = {
    'EGFR p.L858R': {
        gene: 'EGFR', variant: 'p.L858R',
        totalCases: 47, prevalence: '16.4%', frequency: 47,
        cases: [
            { id: 'P-00123', name: '张明远', age: 62, gender: '男', diagnosis: '肺腺癌', stage: 'IIIB', dataset: '肺癌登记' },
            { id: 'P-00089', name: '王淑芬', age: 55, gender: '女', diagnosis: '肺腺癌', stage: 'IIIA', dataset: '泛癌联合' },
            { id: 'P-00234', name: '李建国', age: 68, gender: '男', diagnosis: '非小细胞肺癌', stage: 'IV', dataset: '肺癌登记' },
            { id: 'P-00456', name: '赵雪梅', age: 48, gender: '女', diagnosis: '肺腺癌', stage: 'II', dataset: '泛癌联合' },
            { id: 'P-00512', name: '陈伟', age: 71, gender: '男', diagnosis: '肺腺癌', stage: 'IV', dataset: '肺癌登记' }
        ],
        genderDist: [{ name: '男', value: 28 }, { name: '女', value: 19 }],
        ageDistribution: [
            { name: '<40', value: 3 }, { name: '40-49', value: 6 },
            { name: '50-59', value: 14 }, { name: '60-69', value: 16 },
            { name: '≥70', value: 8 }
        ]
    },
    'KRAS p.G12C': {
        gene: 'KRAS', variant: 'p.G12C',
        totalCases: 32, prevalence: '11.2%', frequency: 32,
        cases: [
            { id: 'P-00301', name: '刘芳', age: 58, gender: '女', diagnosis: '肺腺癌', stage: 'III', dataset: '肺癌登记' },
            { id: 'P-00345', name: '孙强', age: 64, gender: '男', diagnosis: '结直肠癌', stage: 'II', dataset: '泛癌联合' }
        ],
        genderDist: [{ name: '男', value: 19 }, { name: '女', value: 13 }],
        ageDistribution: [
            { name: '<40', value: 1 }, { name: '40-49', value: 4 },
            { name: '50-59', value: 11 }, { name: '60-69', value: 12 },
            { name: '≥70', value: 4 }
        ]
    }
};

var mockNlAnswers = [
    {
        question: 'EGFR L858R突变在肺癌患者中的年龄分布',
        answer: '在数据集中，共有 **47 例** EGFR L858R 突变的肺癌患者，年龄分布如下：\n\n| 年龄段 | 人数 | 占比 |\n|--------|------|------|\n| <40 | 3 | 6.4% |\n| 40-49 | 6 | 12.8% |\n| 50-59 | 14 | 29.8% |\n| 60-69 | 16 | 34.0% |\n| ≥70 | 8 | 17.0% |\n\n**平均年龄 58.3 岁**，60岁以上占 51.1%。该突变在女性患者中更常见（女:男 = 19:28）。',
        confidence: 0.95,
        relatedQueries: ['该突变的靶向药物有哪些？', 'EGFR突变与生存期的关系？']
    },
    {
        question: '哪些患者携带BRCA突变且年龄小于50岁？',
        answer: '在数据集中，有 **12 例** 携带 BRCA 突变且年龄 <50 岁的患者，其中：\n\n- BRCA1 突变：7 例（平均年龄 42 岁）\n- BRCA2 突变：5 例（平均年龄 45 岁）\n- 覆盖病种：乳腺癌（9例）、卵巢癌（3例）\n\n所有患者均已完成基因组和转录组测序。',
        confidence: 0.92,
        relatedQueries: ['BRCA突变与靶向治疗的关系', '年轻乳腺癌患者的治疗方案']
    }
];

var searchSuggestions = {
    popularGenes: ['EGFR', 'KRAS', 'TP53', 'BRCA1', 'BRAF', 'PIK3CA'],
    recentSearches: [
        { type: 'keyword', value: '肺癌晚期' },
        { type: 'gene', value: 'EGFR p.L858R' },
        { type: 'gene', value: 'KRAS p.G12C' },
        { type: 'nl', value: '三阴性乳腺癌的免疫组化特征' }
    ],
    hotQuestions: [
        '哪些基因突变在肺癌中频率最高？',
        '免疫治疗标志物PD-L1的表达分布如何？',
        'MSI-H状态与肿瘤类型的关系？'
    ]
};