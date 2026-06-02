/* ===== 当前队列上下文 ===== */
var currentCohort = {
    id: 1,
    name: '晚期肺癌免疫治疗队列',
    status: 'open',
    statusText: '开放入组中',
    owner: '张医生',
    currentCount: 187,
    targetCount: 300
};

/* ===== 患者列表数据（扩展更多样本用于图表展示） ===== */
var mockPatients = [
    { id: 'P20260401001', name: '王*明', gender: '男', age: 56, status: 'pending', statusText: '待审核', enrollTime: '2026-04-27 10:15:42', reviewer: '-', group: '-', diagnosis: '非小细胞肺癌 IIIb期', ecog: 1 },
    { id: 'P20260401002', name: '李*华', gender: '女', age: 48, status: 'pending', statusText: '待审核', enrollTime: '2026-04-27 10:15:42', reviewer: '-', group: '-', diagnosis: '非小细胞肺癌 IV期', ecog: 2 },
    { id: 'P20260328003', name: '张*强', gender: '男', age: 62, status: 'enrolled', statusText: '已入组', enrollTime: '2026-04-15 09:30:00', reviewer: '张医生', group: 'A-实验组', diagnosis: '非小细胞肺癌 IV期', ecog: 1 },
    { id: 'P20260328004', name: '陈*丽', gender: '女', age: 44, status: 'enrolled', statusText: '已入组', enrollTime: '2026-04-14 14:20:15', reviewer: '张医生', group: 'B-对照组', diagnosis: '非小细胞肺癌 IIIB期', ecog: 0 },
    { id: 'P20260328005', name: '刘*伟', gender: '男', age: 71, status: 'active_followup', statusText: '活跃随访', enrollTime: '2026-03-28 11:00:00', reviewer: '李教授', group: 'A-实验组', diagnosis: '非小细胞肺癌 IV期', ecog: 1 },
    { id: 'P20260315006', name: '赵*芳', gender: '女', age: 58, status: 'active_followup', statusText: '活跃随访', enrollTime: '2026-03-15 09:00:00', reviewer: '李教授', group: 'B-对照组', diagnosis: '非小细胞肺癌 IIIB期', ecog: 2 },
    { id: 'P20260315007', name: '孙*军', gender: '男', age: 65, status: 'failed', statusText: '筛查失败', enrollTime: '2026-04-10 16:30:00', reviewer: '张医生', group: '-', excludeReason: '符合排除标准', diagnosis: '非小细胞肺癌 IV期', ecog: 3 },
    { id: 'P20260310008', name: '周*红', gender: '女', age: 52, status: 'dropout', statusText: '已脱落', enrollTime: '2026-03-10 10:00:00', reviewer: '李教授', group: 'A-实验组', dropoutTime: '2026-04-20', dropoutReason: '失访', diagnosis: '非小细胞肺癌 IV期', ecog: 1 },
    { id: 'P20260305009', name: '吴*杰', gender: '男', age: 68, status: 'endpoint', statusText: '终点事件', enrollTime: '2026-03-05 14:00:00', reviewer: '李教授', group: 'A-实验组', endpointType: '疾病进展', endpointTime: '2026-04-18', diagnosis: '非小细胞肺癌 IV期', ecog: 2 },
    { id: 'P20260228010', name: '黄*兰', gender: '女', age: 47, status: 'completed', statusText: '已完成', enrollTime: '2026-02-28 09:00:00', reviewer: '李教授', group: 'B-对照组', diagnosis: '非小细胞肺癌 IIIB期', ecog: 0 },
    { id: 'P20260401011', name: '郑*峰', gender: '男', age: 59, status: 'pending', statusText: '待审核', enrollTime: '2026-04-27 10:15:42', reviewer: '-', group: '-', diagnosis: '非小细胞肺癌 IV期', ecog: 1 },
    { id: 'P20260401012', name: '何*敏', gender: '女', age: 41, status: 'enrolled', statusText: '已入组', enrollTime: '2026-04-16 11:30:00', reviewer: '张医生', group: 'A-实验组', diagnosis: '非小细胞肺癌 IIIB期', ecog: 0 },
    { id: 'P20260401013', name: '马*龙', gender: '男', age: 63, status: 'enrolled', statusText: '已入组', enrollTime: '2026-04-17 08:45:00', reviewer: '张医生', group: 'A-实验组', diagnosis: '非小细胞肺癌 IV期', ecog: 1 },
    { id: 'P20260401014', name: '林*婷', gender: '女', age: 39, status: 'enrolled', statusText: '已入组', enrollTime: '2026-04-18 10:20:00', reviewer: '李教授', group: 'B-对照组', diagnosis: '非小细胞肺癌 IIIB期', ecog: 0 },
    { id: 'P20260401015', name: '杨*波', gender: '男', age: 72, status: 'active_followup', statusText: '活跃随访', enrollTime: '2026-03-20 09:15:00', reviewer: '李教授', group: 'A-实验组', diagnosis: '非小细胞肺癌 IV期', ecog: 2 },
    { id: 'P20260401016', name: '徐*娟', gender: '女', age: 55, status: 'active_followup', statusText: '活跃随访', enrollTime: '2026-03-22 14:00:00', reviewer: '张医生', group: 'B-对照组', diagnosis: '非小细胞肺癌 IIIB期', ecog: 1 },
    { id: 'P20260401017', name: '高*鹏', gender: '男', age: 45, status: 'pending', statusText: '待审核', enrollTime: '2026-04-28 11:00:00', reviewer: '-', group: '-', diagnosis: '非小细胞肺癌 IV期', ecog: 1 },
    { id: 'P20260401018', name: '罗*静', gender: '女', age: 50, status: 'pending', statusText: '待审核', enrollTime: '2026-04-28 13:30:00', reviewer: '-', group: '-', diagnosis: '非小细胞肺癌 IIIB期', ecog: 0 },
    { id: 'P20260401019', name: '韩*磊', gender: '男', age: 60, status: 'failed', statusText: '筛查失败', enrollTime: '2026-04-12 15:00:00', reviewer: '张医生', group: '-', excludeReason: '不符合纳入标准', diagnosis: '非小细胞肺癌 IV期', ecog: 3 },
    { id: 'P20260401020', name: '唐*霞', gender: '女', age: 43, status: 'enrolled', statusText: '已入组', enrollTime: '2026-04-19 09:00:00', reviewer: '李教授', group: 'A-实验组', diagnosis: '非小细胞肺癌 IV期', ecog: 1 }
];

/* ===== 分组数据（含类型标记） ===== */
var mockGroups = [
    {
        id: 1,
        name: '全部患者',
        count: 20,
        type: 'system',
        children: [
            {
                id: 2,
                name: '入组患者',
                count: 8,
                type: 'system',
                children: [
                    { id: 3, name: 'A-实验组', count: 5, type: 'system', children: [] },
                    { id: 4, name: 'B-对照组', count: 3, type: 'system', children: [] }
                ]
            },
            { id: 5, name: '待审核', count: 5, type: 'system', children: [] },
            { id: 6, name: '筛查失败', count: 2, type: 'system', children: [] },
            { id: 7, name: '已脱落', count: 1, type: 'system', children: [] },
            { id: 8, name: '已完成', count: 1, type: 'system', children: [] },
            { id: 9, name: '终点事件', count: 1, type: 'system', children: [] }
        ]
    }
];

/* ===== 纳排条件匹配（用于审核弹窗） ===== */
var mockCriteriaMatch = {
    patientId: 'P20260401001',
    inclusion: [
        { field: '年龄', operator: '>=', value: '18岁', actual: '56岁', matched: true },
        { field: '病理诊断', operator: '包含', value: '非小细胞肺癌', actual: '非小细胞肺癌 IIIb期', matched: true },
        { field: '临床分期', operator: '包含', value: 'IIIB-IV期', actual: 'IIIb期', matched: true },
        { field: 'ECOG评分', operator: '<=', value: '2', actual: '1', matched: true }
    ],
    exclusion: [
        { field: '既往治疗', operator: '包含', value: '免疫治疗', actual: '无', matched: false },
        { field: '合并症', operator: '包含', value: '自身免疫性疾病', actual: '无', matched: false },
        { field: '预期生存', operator: '<', value: '3个月', actual: '评估>6个月', matched: false }
    ]
};

/* ===== 排除原因标准化选项 ===== */
var excludeReasons = [
    { value: 'not_inclusion', label: '不符合纳入标准' },
    { value: 'meet_exclusion', label: '符合排除标准' },
    { value: 'patient_refuse', label: '患者拒绝' },
    { value: 'lost_followup', label: '失访' },
    { value: 'researcher_judgement', label: '研究者判断' },
    { value: 'other', label: '其他' }
];

/* ===== 患者状态定义 ===== */
var patientStatuses = [
    { value: 'pending', label: '待审核', color: '#b54708', bg: '#fff8e5' },
    { value: 'enrolled', label: '已入组', color: '#175cd3', bg: '#eff6ff' },
    { value: 'active_followup', label: '活跃随访', color: '#027a48', bg: '#ecfdf3' },
    { value: 'failed', label: '筛查失败', color: '#b42318', bg: '#fef3f2' },
    { value: 'dropout', label: '已脱落', color: '#667085', bg: '#f2f4f7' },
    { value: 'completed', label: '已完成', color: '#027a48', bg: '#ecfdf3' },
    { value: 'endpoint', label: '终点事件', color: '#c5285c', bg: '#fff1f0' }
];

/* ===== V2 新增：可分组字段定义 ===== */
var groupableFields = [
    {
        value: 'gender',
        label: '性别',
        type: 'categorical',
        groups: [
            { name: '男性', filter: function(p) { return p.gender === '男'; } },
            { name: '女性', filter: function(p) { return p.gender === '女'; } }
        ]
    },
    {
        value: 'age',
        label: '年龄',
        type: 'numeric',
        defaultBins: [
            { name: '≤40岁', min: 0, max: 40 },
            { name: '41-60岁', min: 41, max: 60 },
            { name: '>60岁', min: 61, max: 200 }
        ],
        bins: null
    },
    {
        value: 'diagnosis',
        label: '诊断分期',
        type: 'categorical',
        groups: [
            { name: 'IIIB期', filter: function(p) { return p.diagnosis.indexOf('IIIB') !== -1; } },
            { name: 'IV期', filter: function(p) { return p.diagnosis.indexOf('IV') !== -1; } }
        ]
    },
    {
        value: 'ecog',
        label: 'ECOG评分',
        type: 'categorical',
        groups: [
            { name: 'ECOG 0', filter: function(p) { return p.ecog === 0; } },
            { name: 'ECOG 1', filter: function(p) { return p.ecog === 1; } },
            { name: 'ECOG 2+', filter: function(p) { return p.ecog >= 2; } }
        ]
    },
    {
        value: 'status',
        label: '患者状态',
        type: 'categorical',
        groups: [
            { name: '待审核', filter: function(p) { return p.status === 'pending'; } },
            { name: '已入组', filter: function(p) { return p.status === 'enrolled'; } },
            { name: '活跃随访', filter: function(p) { return p.status === 'active_followup'; } },
            { name: '其他', filter: function(p) { return ['pending','enrolled','active_followup'].indexOf(p.status) === -1; } }
        ]
    }
];

/* ===== V2 新增：分布分析维度定义 ===== */
var dimensionOptions = [
    { value: 'age', label: '年龄分布', type: 'numeric' },
    { value: 'gender', label: '性别比例', type: 'categorical' },
    { value: 'diagnosis', label: '诊断分布', type: 'categorical' },
    { value: 'ecog', label: 'ECOG评分分布', type: 'categorical' },
    { value: 'status', label: '患者状态分布', type: 'categorical' }
];

/* ===== V2 新增：分组类型定义 ===== */
var groupTypes = {
    system: { label: '系统', color: '#6b7280', bg: '#f3f4f6' },
    custom: { label: '自定义', color: '#027a48', bg: '#ecfdf3' },
    auto: { label: '自动', color: '#175cd3', bg: '#eff6ff' }
};

/* ===== V2 新增：图表颜色方案 ===== */
var chartColors = {
    groupA: {
        primary: '#c5285c',
        palette: ['#c5285c', '#e84670', '#d58591', '#f0a3b5', '#f5c7d3', '#fbe0e7', '#9e1f49', '#b32353'],
        gradient: ['#c5285c', '#e84670']
    },
    groupB: {
        primary: '#1e293b',
        palette: ['#1e293b', '#334155', '#475569', '#64748b', '#94a3b8', '#cbd5e1', '#0f172a', '#1a2332'],
        gradient: ['#1e293b', '#334155']
    },
    comparison: ['#c5285c', '#1e293b', '#e84670', '#334155', '#d58591', '#475569', '#f0a3b5', '#64748b']
};