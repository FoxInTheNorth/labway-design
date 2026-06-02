/* ===== 当前队列上下文 ===== */
const currentCohort = {
    id: 1,
    name: '晚期肺癌免疫治疗队列',
    status: 'open',
    statusText: '开放入组中',
    owner: '张医生',
    currentCount: 187,
    targetCount: 300
};

/* ===== 患者列表数据 ===== */
const mockPatients = [
    {
        id: 'P20260401001',
        name: '王*明',
        gender: '男',
        age: 56,
        status: 'pending',
        statusText: '待审核',
        enrollTime: '2026-04-27 10:15:42',
        reviewer: '-',
        group: '-',
        diagnosis: '非小细胞肺癌 IIIb期',
        ecog: 1
    },
    {
        id: 'P20260401002',
        name: '李*华',
        gender: '女',
        age: 48,
        status: 'pending',
        statusText: '待审核',
        enrollTime: '2026-04-27 10:15:42',
        reviewer: '-',
        group: '-',
        diagnosis: '非小细胞肺癌 IV期',
        ecog: 2
    },
    {
        id: 'P20260328003',
        name: '张*强',
        gender: '男',
        age: 62,
        status: 'enrolled',
        statusText: '已入组',
        enrollTime: '2026-04-15 09:30:00',
        reviewer: '张医生',
        group: 'A-实验组',
        diagnosis: '非小细胞肺癌 IV期',
        ecog: 1
    },
    {
        id: 'P20260328004',
        name: '陈*丽',
        gender: '女',
        age: 44,
        status: 'enrolled',
        statusText: '已入组',
        enrollTime: '2026-04-14 14:20:15',
        reviewer: '张医生',
        group: 'B-对照组',
        diagnosis: '非小细胞肺癌 IIIB期',
        ecog: 0
    },
    {
        id: 'P20260328005',
        name: '刘*伟',
        gender: '男',
        age: 71,
        status: 'active_followup',
        statusText: '活跃随访',
        enrollTime: '2026-03-28 11:00:00',
        reviewer: '李教授',
        group: 'A-实验组',
        diagnosis: '非小细胞肺癌 IV期',
        ecog: 1
    },
    {
        id: 'P20260315006',
        name: '赵*芳',
        gender: '女',
        age: 58,
        status: 'active_followup',
        statusText: '活跃随访',
        enrollTime: '2026-03-15 09:00:00',
        reviewer: '李教授',
        group: 'B-对照组',
        diagnosis: '非小细胞肺癌 IIIB期',
        ecog: 2
    },
    {
        id: 'P20260315007',
        name: '孙*军',
        gender: '男',
        age: 65,
        status: 'failed',
        statusText: '筛查失败',
        enrollTime: '2026-04-10 16:30:00',
        reviewer: '张医生',
        group: '-',
        excludeReason: '符合排除标准',
        diagnosis: '非小细胞肺癌 IV期',
        ecog: 3
    },
    {
        id: 'P20260310008',
        name: '周*红',
        gender: '女',
        age: 52,
        status: 'dropout',
        statusText: '已脱落',
        enrollTime: '2026-03-10 10:00:00',
        reviewer: '李教授',
        group: 'A-实验组',
        dropoutTime: '2026-04-20',
        dropoutReason: '失访',
        diagnosis: '非小细胞肺癌 IV期',
        ecog: 1
    },
    {
        id: 'P20260305009',
        name: '吴*杰',
        gender: '男',
        age: 68,
        status: 'endpoint',
        statusText: '终点事件',
        enrollTime: '2026-03-05 14:00:00',
        reviewer: '李教授',
        group: 'A-实验组',
        endpointType: '疾病进展',
        endpointTime: '2026-04-18',
        diagnosis: '非小细胞肺癌 IV期',
        ecog: 2
    },
    {
        id: 'P20260228010',
        name: '黄*兰',
        gender: '女',
        age: 47,
        status: 'completed',
        statusText: '已完成',
        enrollTime: '2026-02-28 09:00:00',
        reviewer: '李教授',
        group: 'B-对照组',
        diagnosis: '非小细胞肺癌 IIIB期',
        ecog: 0
    },
    {
        id: 'P20260401011',
        name: '郑*峰',
        gender: '男',
        age: 59,
        status: 'pending',
        statusText: '待审核',
        enrollTime: '2026-04-27 10:15:42',
        reviewer: '-',
        group: '-',
        diagnosis: '非小细胞肺癌 IV期',
        ecog: 1
    },
    {
        id: 'P20260401012',
        name: '何*敏',
        gender: '女',
        age: 41,
        status: 'enrolled',
        statusText: '已入组',
        enrollTime: '2026-04-16 11:30:00',
        reviewer: '张医生',
        group: 'A-实验组',
        diagnosis: '非小细胞肺癌 IIIB期',
        ecog: 0
    }
];

/* ===== 分组数据 ===== */
const mockGroups = [
    {
        id: 1,
        name: '全部患者',
        count: 12,
        children: [
            {
                id: 2,
                name: '入组患者',
                count: 7,
                children: [
                    { id: 3, name: 'A-实验组', count: 4, children: [] },
                    { id: 4, name: 'B-对照组', count: 3, children: [] }
                ]
            },
            { id: 5, name: '待审核', count: 3, children: [] },
            { id: 6, name: '筛查失败', count: 1, children: [] },
            { id: 7, name: '已脱落', count: 1, children: [] },
            { id: 8, name: '已完成', count: 1, children: [] }
        ]
    }
];

/* ===== 纳排条件匹配（用于审核弹窗） ===== */
const mockCriteriaMatch = {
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
const excludeReasons = [
    { value: 'not_inclusion', label: '不符合纳入标准' },
    { value: 'meet_exclusion', label: '符合排除标准' },
    { value: 'patient_refuse', label: '患者拒绝' },
    { value: 'lost_followup', label: '失访' },
    { value: 'researcher_judgement', label: '研究者判断' },
    { value: 'other', label: '其他' }
];

/* ===== 患者状态定义 ===== */
const patientStatuses = [
    { value: 'pending', label: '待审核', color: '#b54708', bg: '#fff8e5' },
    { value: 'enrolled', label: '已入组', color: '#175cd3', bg: '#eff6ff' },
    { value: 'active_followup', label: '活跃随访', color: '#027a48', bg: '#ecfdf3' },
    { value: 'failed', label: '筛查失败', color: '#b42318', bg: '#fef3f2' },
    { value: 'dropout', label: '已脱落', color: '#667085', bg: '#f2f4f7' },
    { value: 'completed', label: '已完成', color: '#027a48', bg: '#ecfdf3' },
    { value: 'endpoint', label: '终点事件', color: '#c5285c', bg: '#fff1f0' }
];