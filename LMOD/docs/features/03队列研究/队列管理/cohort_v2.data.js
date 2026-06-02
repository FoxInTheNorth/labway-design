/* ===== 队列列表数据 ===== */
const mockCohorts = [
    {
        id: 1,
        name: '晚期肺癌免疫治疗队列',
        status: 'open',
        statusText: '开放入组中',
        createTime: '2026-03-15',
        owner: '张医生',
        description: '评估PD-1抑制剂联合化疗在晚期非小细胞肺癌中的疗效与安全性',
        currentCount: 187,
        targetCount: 300,
        followupEnd: '2027-06-30',
        studyType: '实验性研究',
        irbNo: 'IRB-2026-0312',
        lastActivity: '2026-04-27 14:30'
    },
    {
        id: 2,
        name: 'EGFR突变术后辅助治疗',
        status: 'locked',
        statusText: '已锁定',
        createTime: '2026-01-22',
        owner: '李教授',
        description: 'EGFR敏感突变患者术后奥希替尼辅助治疗的真实世界研究',
        currentCount: 256,
        targetCount: 256,
        followupEnd: '2028-01-01',
        studyType: '观察性研究',
        irbNo: 'IRB-2026-0088',
        lastActivity: '2026-04-20 09:15'
    },
    {
        id: 3,
        name: '结直肠癌肝转移登记研究',
        status: 'followup',
        statusText: '随访中',
        createTime: '2025-11-08',
        owner: '王主任',
        description: '多中心结直肠癌同时性肝转移患者治疗模式与预后登记',
        currentCount: 412,
        targetCount: 500,
        followupEnd: '2027-11-08',
        studyType: '登记研究',
        irbNo: 'IRB-2025-0756',
        lastActivity: '2026-04-26 16:45'
    },
    {
        id: 4,
        name: '乳腺癌新辅助化疗队列',
        status: 'open',
        statusText: '开放入组中',
        createTime: '2026-04-01',
        owner: '刘医生',
        description: '三阴性乳腺癌新辅助化疗疗效预测生物标志物研究',
        currentCount: 76,
        targetCount: 200,
        followupEnd: '2027-12-31',
        studyType: '实验性研究',
        irbNo: 'IRB-2026-0401',
        lastActivity: '2026-04-25 10:20'
    }
];

/* ===== 成员管理数据 ===== */
const mockMembers = [
    {
        id: 1,
        name: '张医生',
        role: 'PI',
        roleText: '主要研究者',
        department: '肿瘤内科',
        email: 'zhangyw@hospital.com',
        phone: '138****6789',
        joinTime: '2026-03-15',
        lastActive: '2026-04-27 14:30',
        status: 'active',
        statusText: '已激活',
        avatar: '张'
    },
    {
        id: 2,
        name: '李护士',
        role: 'CRC',
        roleText: '研究协调员',
        department: '肿瘤内科',
        email: 'linv@hospital.com',
        phone: '139****2345',
        joinTime: '2026-03-16',
        lastActive: '2026-04-27 11:20',
        status: 'active',
        statusText: '已激活',
        avatar: '李'
    },
    {
        id: 3,
        name: '王研究员',
        role: 'DM',
        roleText: '数据管理员',
        department: '临床数据中心',
        email: 'wangyj@hospital.com',
        phone: '137****8901',
        joinTime: '2026-03-18',
        lastActive: '2026-04-25 16:45',
        status: 'active',
        statusText: '已激活',
        avatar: '王'
    },
    {
        id: 4,
        name: '赵主任',
        role: 'Co-PI',
        roleText: '副主要研究者',
        department: '胸外科',
        email: 'zhaodr@hospital.com',
        phone: '136****4567',
        joinTime: '2026-03-20',
        lastActive: '2026-04-22 09:00',
        status: 'active',
        statusText: '已激活',
        avatar: '赵'
    },
    {
        id: 5,
        name: '陈助理',
        role: 'RA',
        roleText: '研究助理',
        department: '肿瘤内科',
        email: 'chenzl@hospital.com',
        phone: '135****7890',
        joinTime: '2026-04-01',
        lastActive: '2026-04-26 13:30',
        status: 'active',
        statusText: '已激活',
        avatar: '陈'
    },
    {
        id: 6,
        name: '刘统计',
        role: 'STAT',
        roleText: '统计师',
        department: '生物统计室',
        email: 'liutj@hospital.com',
        phone: '133****1234',
        joinTime: '2026-04-10',
        lastActive: '-',
        status: 'pending',
        statusText: '待激活',
        avatar: '刘'
    }
];

/* ===== 角色权限配置 ===== */
const memberRoles = [
    { value: 'PI', label: '主要研究者', desc: '最高权限，可管理所有设置和成员' },
    { value: 'Co-PI', label: '副主要研究者', desc: '可查看所有数据，协助管理成员' },
    { value: 'CRC', label: '研究协调员', desc: '管理入组、随访、数据录入' },
    { value: 'DM', label: '数据管理员', desc: '管理数据导入、导出、清洗' },
    { value: 'RA', label: '研究助理', desc: '查看数据，协助数据录入' },
    { value: 'STAT', label: '统计师', desc: '查看数据，执行统计分析' }
];

/* ===== 权限矩阵 ===== */
const permissionMatrix = {
    'PI': { view: true, edit: true, enroll: true, followup: true, export: true, manageMember: true, lockData: true, archive: true },
    'Co-PI': { view: true, edit: true, enroll: true, followup: true, export: true, manageMember: false, lockData: false, archive: false },
    'CRC': { view: true, edit: false, enroll: true, followup: true, export: false, manageMember: false, lockData: false, archive: false },
    'DM': { view: true, edit: false, enroll: false, followup: false, export: true, manageMember: false, lockData: false, archive: false },
    'RA': { view: true, edit: false, enroll: false, followup: true, export: false, manageMember: false, lockData: false, archive: false },
    'STAT': { view: true, edit: false, enroll: false, followup: false, export: true, manageMember: false, lockData: false, archive: false }
};

/* ===== 活动日志数据 ===== */
const mockActivityLog = [
    { time: '2026-04-27 14:30', user: '张医生', action: '更新了纳排条件', type: 'config' },
    { time: '2026-04-27 10:15', user: '系统', action: '自动入组新增 3 名患者', type: 'enroll' },
    { time: '2026-04-26 16:45', user: '李护士', action: '完成 12 名患者随访录入', type: 'followup' },
    { time: '2026-04-26 13:30', user: '陈助理', action: '导入患者数据 28 条', type: 'data' },
    { time: '2026-04-25 10:20', user: '张医生', action: '邀请刘统计加入队列', type: 'member' },
    { time: '2026-04-24 09:00', user: '系统', action: '每日纳排筛查完成，新增 5 名待审核', type: 'enroll' },
    { time: '2026-04-23 15:30', user: '王研究员', action: '导出基线数据报告', type: 'data' },
    { time: '2026-04-22 11:00', user: '张医生', action: '锁定队列数据', type: 'lock' }
];

/* ===== 纳排条件数据 ===== */
const mockCriteria = {
    inclusion: [
        { field: '年龄', operator: '>=', value: '18岁', logic: 'AND' },
        { field: '病理诊断', operator: '包含', value: '非小细胞肺癌', logic: 'AND' },
        { field: '临床分期', operator: '包含', value: 'IIIB-IV期', logic: 'AND' },
        { field: 'ECOG评分', operator: '<=', value: '2', logic: 'AND' }
    ],
    exclusion: [
        { field: '既往治疗', operator: '包含', value: '免疫治疗', logic: 'OR' },
        { field: '合并症', operator: '包含', value: '自身免疫性疾病', logic: 'OR' },
        { field: '预期生存', operator: '<', value: '3个月', logic: 'OR' }
    ]
};