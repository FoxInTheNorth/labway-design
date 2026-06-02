/* ===== 首页 v2 模拟数据 ===== */

// 用户信息
var currentUser = {
    name: '张主任',
    avatar: 'ZP',
    department: '临床科研中心',
    privateCount: 2
};

// KPI 核心指标（合并为 4 个）
var kpiData = {
    patients: 822,
    samples: 7624,
    activeCohorts: 5,
    pendingTasks: 9
};

// 数据集列表
var datasetOptions = [
    { label: '泛癌基因组-转录组-蛋白组联合数据集', value: 'ds1' },
    { label: '肺癌患者登记数据集', value: 'ds2' },
    { label: '实体瘤免疫治疗数据集', value: 'ds3' }
];

// 快捷操作
var quickActions = [
    { label: '导入数据', desc: '上传多组学文件并创建数据集', icon: 'ph-upload-simple', bgColor: 'rgba(197,40,92,0.1)', color: 'var(--life-red)', action: 'import' },
    { label: '新建队列', desc: '创建科研队列与纳排条件', icon: 'ph-plus-circle', bgColor: 'rgba(21,94,239,0.1)', color: '#1558ef', action: 'cohort' },
    { label: '数据探索', desc: '按条件筛选与检索数据', icon: 'ph-magnifying-glass', bgColor: 'rgba(5,150,105,0.1)', color: '#059669', action: 'explore' },
    { label: '统计分析', desc: '队列数据统计与可视化', icon: 'ph-chart-line-up', bgColor: 'rgba(124,58,237,0.1)', color: '#7c3aed', action: 'stats' }
];

// 待办列表
var todoList = [
    { title: '入组审核：肺癌免疫治疗队列', sub: '3名患者待审核', count: 3, color: 'red', countColor: '#dc2626' },
    { title: '随访提醒：泛癌基因组学队列', sub: '本周需完成5例随访', count: 5, color: 'orange', countColor: '#d97706' },
    { title: '权限审批：王明申请研究员角色', sub: '来自临床研究部', count: 1, color: 'blue', countColor: '#2563eb' }
];

// 数据质量指标
var qualityMetrics = [
    { label: '基因组覆盖率', value: 92 },
    { label: '转录组完整率', value: 87 },
    { label: '蛋白组匹配率', value: 76 },
    { label: '临床数据完整', value: 94 }
];

// 工具箱
var toolboxItems = [
    { label: '操作手册', icon: 'ph-book-open' },
    { label: '数据字典', icon: 'ph-book' },
    { label: 'API文档', icon: 'ph-code' },
    { label: '系统公告', icon: 'ph-megaphone' }
];

// 最近活跃队列（用于 Banner 区域简要展示）
var recentCohorts = [
    { id: 1, name: '肺癌免疫治疗', status: 'open', statusText: '入组中', count: 187 },
    { id: 2, name: '泛癌基因组学', status: 'followup', statusText: '随访中', count: 342 },
    { id: 3, name: '乳腺癌内分泌', status: 'locked', statusText: '已锁定', count: 156 }
];

// 最近活动日志
var recentActivity = [
    { user: '张医生', action: '锁定了队列「肺癌免疫治疗」', time: '10 分钟前', type: 'followup' },
    { user: '系统', action: '完成了文件导入（12个VCF文件）', time: '30 分钟前', type: 'data' },
    { user: '李主任', action: '创建了新队列「胃癌靶向治疗」', time: '2 小时前', type: 'config' },
    { user: '王协调员', action: '审核通过了4名患者入组', time: '3 小时前', type: 'enroll' },
    { user: '赵研究员', action: '申请了队列「乳腺癌」的成员权限', time: '昨天 16:30', type: 'member' },
    { user: '系统', action: '自动筛查完成，发现2名新匹配患者', time: '昨天 08:00', type: 'data' }
];

// ===== ECharts 图表数据 =====

// 病例部位分布数据
var bodyPartData = {
    categories: ['肺', '乳腺', '胃', '结直肠', '肝', '胰腺', '甲状腺', '前列腺', '卵巢', '膀胱'],
    values: [286, 152, 98, 87, 65, 42, 36, 28, 18, 10]
};

// 组学分布数据
var omicsData = [
    { name: '基因组（WGS）', value: 3840 },
    { name: '转录组（RNA-seq）', value: 2156 },
    { name: '蛋白组（质谱）', value: 1205 },
    { name: '表观组（甲基化）', value: 423 }
];

// WHO 肿瘤分类数据（树形）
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

// 活动类型图标映射
var activityIconMap = {
    config: 'ph-gear-six',
    enroll: 'ph-user-plus',
    followup: 'ph-lock',
    data: 'ph-database',
    member: 'ph-user'
};

// 私有数据集列表（模拟）
var privateDatasets = [
    { id: 'pd1', name: '肺腺癌新辅助治疗队列（未发表）', patients: 48, created: '2026-03-15', status: '进行中' },
    { id: 'pd2', name: '结直肠癌免疫标志物研究', patients: 23, created: '2026-01-08', status: '数据收集中' }
];