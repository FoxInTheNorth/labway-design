/* ===== 队列列表（用于权限矩阵的队列选择器） ===== */
const auditCohorts = [
    { id: 1, name: '晚期肺癌免疫治疗队列', status: 'open', statusText: '开放入组中', owner: '张医生' },
    { id: 2, name: 'EGFR突变术后辅助治疗', status: 'locked', statusText: '已锁定', owner: '李教授' },
    { id: 3, name: '结直肠癌肝转移登记研究', status: 'followup', statusText: '随访中', owner: '王主任' },
    { id: 4, name: '乳腺癌新辅助化疗队列', status: 'open', statusText: '开放入组中', owner: '刘医生' }
];

/* ===== 全局默认角色模板 ===== */
const defaultRoleTemplates = [
    {
        value: 'PI', label: '主要研究者', color: '#c5285c',
        desc: '最高权限，可管理所有设置和成员',
        permissions: { view: true, edit: true, enroll: true, followup: true, export: true, manageMember: true, lockData: true, archive: true }
    },
    {
        value: 'Co-PI', label: '副主要研究者', color: '#d97706',
        desc: '可查看所有数据，协助管理成员',
        permissions: { view: true, edit: true, enroll: true, followup: true, export: true, manageMember: false, lockData: false, archive: false }
    },
    {
        value: 'CRC', label: '研究协调员', color: '#175cd3',
        desc: '管理入组审核、随访管理、数据导出',
        permissions: { view: true, edit: false, enroll: true, followup: true, export: true, manageMember: false, lockData: false, archive: false }
    },
    {
        value: 'DM', label: '数据管理员', color: '#027a48',
        desc: '管理数据导入、导出、清洗',
        permissions: { view: true, edit: false, enroll: false, followup: false, export: true, manageMember: false, lockData: false, archive: false }
    },
    {
        value: 'RA', label: '研究助理', color: '#6941c6',
        desc: '查看数据，协助数据录入',
        permissions: { view: true, edit: false, enroll: false, followup: true, export: false, manageMember: false, lockData: false, archive: false }
    },
    {
        value: 'STAT', label: '统计师', color: '#667085',
        desc: '查看数据，执行统计分析',
        permissions: { view: true, edit: false, enroll: false, followup: false, export: true, manageMember: false, lockData: false, archive: false }
    },
    {
        value: 'OBS', label: '观察员', color: '#98a2b3',
        desc: '仅只读权限，不可导出和修改',
        permissions: { view: true, edit: false, enroll: false, followup: false, export: false, manageMember: false, lockData: false, archive: false }
    },
    {
        value: 'IR', label: '独立审核人', color: '#0891b2',
        desc: '仅入组审核权限',
        permissions: { view: true, edit: false, enroll: true, followup: false, export: false, manageMember: false, lockData: false, archive: false }
    }
];

/* ===== 队列级权限覆盖 ===== */
const cohortPermissionsOverrides = {
    1: {
        '晚期肺癌免疫治疗队列': {
            CRC: { export: false, enroll: true },
            RA: { followup: false }
        }
    },
    2: {
        'EGFR突变术后辅助治疗': {
            STAT: { view: true, export: true, edit: false }
        }
    },
    3: {
        '结直肠癌肝转移登记研究': {
            DM: { export: true, followup: true }
        }
    },
    4: {
        '乳腺癌新辅助化疗队列': {}
    }
};

/* ===== 权限维度定义 ===== */
const permissionDimensions = [
    { key: 'view', label: '查看数据', icon: 'ph-eye', category: '数据访问' },
    { key: 'edit', label: '编辑设置', icon: 'ph-pencil-simple', category: '队列管理' },
    { key: 'enroll', label: '入组审核', icon: 'ph-user-plus', category: '入组管理' },
    { key: 'followup', label: '随访管理', icon: 'ph-clipboard-text', category: '随访管理' },
    { key: 'export', label: '数据导出', icon: 'ph-download-simple', category: '数据操作' },
    { key: 'manageMember', label: '成员管理', icon: 'ph-users', category: '队列管理' },
    { key: 'lockData', label: '锁定数据', icon: 'ph-lock', category: '数据操作' },
    { key: 'archive', label: '归档队列', icon: 'ph-archive', category: '队列管理' }
];

/* ===== 当前登录用户（模拟 PI 身份） ===== */
const currentUser = {
    name: '张医生',
    role: 'PI',
    cohortIds: [1, 2, 3, 4]  // 在哪些队列拥有PI权限
};

/* ===== 操作审计日志 ===== */
const mockAuditLogs = [
    {
        id: 1,
        time: '2026-04-27 14:32:18',
        user: '张医生',
        userRole: 'PI',
        action: '修改纳排条件',
        actionType: 'config',
        detail: '将排除条件「预期生存 < 3个月」修改为「预期生存 < 2个月」',
        ip: '192.168.1.105',
        browser: 'Chrome 124.0',
        sensitivity: 'high'
    },
    {
        id: 2,
        time: '2026-04-27 10:15:42',
        user: '系统',
        userRole: '-',
        action: '自动入组新增患者',
        actionType: 'enroll',
        detail: '根据纳排条件自动筛查，新增 3 名患者进入待审核列表',
        ip: '-',
        browser: '-',
        sensitivity: 'normal'
    },
    {
        id: 3,
        time: '2026-04-26 16:45:03',
        user: '李护士',
        userRole: 'CRC',
        action: '录入随访数据',
        actionType: 'followup',
        detail: '完成 12 名患者的随访数据录入，提交日期为 2026-04-26',
        ip: '192.168.1.112',
        browser: 'Chrome 124.0',
        sensitivity: 'normal'
    },
    {
        id: 4,
        time: '2026-04-26 13:30:55',
        user: '陈助理',
        userRole: 'RA',
        action: '导入患者数据',
        actionType: 'data',
        detail: '从「肺癌患者登记表 v3.xlsx」导入 28 条患者数据',
        ip: '192.168.1.118',
        browser: 'Firefox 126.0',
        sensitivity: 'normal'
    },
    {
        id: 5,
        time: '2026-04-26 11:20:00',
        user: '王研究员',
        userRole: 'DM',
        action: '导出基线数据',
        actionType: 'export',
        detail: '导出字段：姓名、年龄、性别、分期、病理类型，共 187 条记录',
        fileHash: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        ip: '192.168.1.108',
        browser: 'Chrome 124.0',
        sensitivity: 'high'
    },
    {
        id: 6,
        time: '2026-04-25 10:20:33',
        user: '张医生',
        userRole: 'PI',
        action: '邀请成员加入',
        actionType: 'member',
        detail: '邀请 刘统计（liutj@hospital.com）以「统计师」角色加入队列',
        ip: '192.168.1.105',
        browser: 'Chrome 124.0',
        sensitivity: 'normal'
    },
    {
        id: 7,
        time: '2026-04-24 09:00:15',
        user: '系统',
        userRole: '-',
        action: '每日纳排筛查',
        actionType: 'enroll',
        detail: '每日凌晨自动执行纳排条件，新增 5 名患者进入待审核列表',
        ip: '-',
        browser: '-',
        sensitivity: 'normal'
    },
    {
        id: 8,
        time: '2026-04-23 15:30:47',
        user: '王研究员',
        userRole: 'DM',
        action: '导出基线数据报告',
        actionType: 'export',
        detail: '导出字段：完整基线数据，共 256 条记录（已锁定队列）',
        fileHash: 'sha256:a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456',
        ip: '192.168.1.108',
        browser: 'Chrome 124.0',
        sensitivity: 'high'
    },
    {
        id: 9,
        time: '2026-04-22 11:00:00',
        user: '张医生',
        userRole: 'PI',
        action: '锁定队列数据',
        actionType: 'lock',
        detail: '锁定队列「EGFR突变术后辅助治疗」基线数据，生成完整快照',
        ip: '192.168.1.105',
        browser: 'Chrome 124.0',
        sensitivity: 'critical'
    },
    {
        id: 10,
        time: '2026-04-21 14:15:22',
        user: '张医生',
        userRole: 'PI',
        action: '变更成员角色',
        actionType: 'member',
        detail: '将「陈助理」角色从「观察员」变更为「研究助理」',
        ip: '192.168.1.105',
        browser: 'Chrome 124.0',
        sensitivity: 'high'
    },
    {
        id: 11,
        time: '2026-04-20 09:00:00',
        user: '张医生',
        userRole: 'PI',
        action: '回退队列状态',
        actionType: 'config',
        detail: '将队列状态从「已锁定」回退至「开放入组中」（需PI权限，已永久留痕）',
        ip: '192.168.1.105',
        browser: 'Chrome 124.0',
        sensitivity: 'critical'
    },
    {
        id: 12,
        time: '2026-04-19 16:00:00',
        user: '李护士',
        userRole: 'CRC',
        action: '审核入组患者',
        actionType: 'enroll',
        detail: '通过 8 名患者入组审核，拒绝 2 名患者（不符合排除条件）',
        ip: '192.168.1.112',
        browser: 'Chrome 124.0',
        sensitivity: 'normal'
    }
];

/* ===== 锁定历史记录 ===== */
const mockLockHistory = [
    {
        id: 1,
        lockTime: '2026-04-22 11:00:00',
        lockUser: '张医生',
        lockUserRole: 'PI',
        cohortName: 'EGFR突变术后辅助治疗',
        snapshotVersion: 'v3',
        snapshotCount: 256,
        diffFromPrev: null,
        note: '正式研究阶段基线锁定',
        ip: '192.168.1.105',
        browser: 'Chrome 124.0'
    },
    {
        id: 2,
        lockTime: '2026-03-28 16:30:00',
        lockUser: '李教授',
        lockUserRole: 'PI',
        cohortName: 'EGFR突变术后辅助治疗',
        snapshotVersion: 'v2',
        snapshotCount: 200,
        diffFromPrev: '新增 56 条患者记录',
        note: '预实验阶段基线锁定',
        ip: '192.168.1.100',
        browser: 'Edge 124.0'
    },
    {
        id: 3,
        lockTime: '2026-03-15 09:00:00',
        lockUser: '李教授',
        lockUserRole: 'PI',
        cohortName: 'EGFR突变术后辅助治疗',
        snapshotVersion: 'v1',
        snapshotCount: 144,
        diffFromPrev: null,
        note: '探索性研究阶段基线锁定',
        ip: '192.168.1.100',
        browser: 'Edge 124.0'
    }
];

/* ===== 操作类型定义 ===== */
const actionTypes = [
    { value: 'config', label: '配置变更', icon: 'ph-gear', color: '#175cd3' },
    { value: 'enroll', label: '入组操作', icon: 'ph-user-plus', color: '#027a48' },
    { value: 'followup', label: '随访管理', icon: 'ph-clipboard-text', color: '#b42318' },
    { value: 'data', label: '数据操作', icon: 'ph-database', color: '#6941c6' },
    { value: 'export', label: '数据导出', icon: 'ph-download-simple', color: '#b54708' },
    { value: 'member', label: '成员管理', icon: 'ph-users', color: '#d97706' },
    { value: 'lock', label: '数据锁定', icon: 'ph-lock', color: '#c5285c' }
];

/* ===== 敏感度等级 ===== */
const sensitivityLevels = {
    normal: { label: '普通', color: '#027a48', bg: '#ecfdf3' },
    high: { label: '敏感', color: '#b54708', bg: '#fff8e5' },
    critical: { label: '高敏感', color: '#b42318', bg: '#fef3f2' }
};