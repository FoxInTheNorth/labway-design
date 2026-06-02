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
        followupEnd: '2027-06-30'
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
        followupEnd: '2028-01-01'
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
        followupEnd: '2027-11-08'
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
        targetCount: 200
    }
];
