/**
 * 数据集列表页 - Mock 数据
 */

// 数据集列表
var MOCK_DATASETS = [
    {
        id: 'ds-001',
        name: '肺癌全组学数据集',
        description: '涵盖非小细胞肺癌患者的基因组、转录组、蛋白质组及临床数据，支持多组学联合分析研究。',
        patientCount: 12345,
        fieldCount: 156,
        filterCount: 3,
        source: 'database',
        sourceLabel: '从基础数据库创建',
        creator: '张研究员',
        creatorAvatar: '张',
        department: '肿瘤内科',
        visibility: 'public',
        status: 'active',
        createdAt: '2026-03-15',
        updatedAt: '2026-05-10',
        favorited: true,
        tags: ['肺癌', '多组学', 'NGS'],
        dataCompleteness: 92,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '肺癌' },
            { field: 'has_ngs', op: 'equals', value: '1' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', '姓名', '性别', '年龄', '诊断', '分期', 'EGFR突变', 'ALK融合', 'PD-L1表达', 'TMB值']
    },
    {
        id: 'ds-002',
        name: '乳腺癌内分泌治疗队列',
        description: '激素受体阳性乳腺癌患者，接受内分泌治疗的随访数据集，包含治疗方案、疗效评估和生存数据。',
        patientCount: 5678,
        fieldCount: 89,
        filterCount: 5,
        source: 'database',
        sourceLabel: '从基础数据库创建',
        creator: '李主任',
        creatorAvatar: '李',
        department: '乳腺外科',
        visibility: 'public',
        status: 'active',
        createdAt: '2026-02-20',
        updatedAt: '2026-05-08',
        favorited: false,
        tags: ['乳腺癌', '内分泌', '随访'],
        dataCompleteness: 88,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '乳腺癌' },
            { field: 'er_status', op: 'equals', value: '阳性' },
            { field: 'pr_status', op: 'equals', value: '阳性' },
            { field: 'treatment_type', op: 'contains', value: '内分泌' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', '姓名', '年龄', 'ER状态', 'PR状态', 'HER2状态', '治疗方案', 'PFS', 'OS']
    },
    {
        id: 'ds-003',
        name: '结直肠癌微卫星不稳定研究',
        description: 'MSI-H/dMMR结直肠癌患者数据集，聚焦免疫治疗响应生物标志物研究。',
        patientCount: 2340,
        fieldCount: 112,
        filterCount: 4,
        source: 'database',
        sourceLabel: '从基础数据库创建',
        creator: '王副研究员',
        creatorAvatar: '王',
        department: '肿瘤内科',
        visibility: 'public',
        status: 'active',
        createdAt: '2026-01-10',
        updatedAt: '2026-05-05',
        favorited: true,
        tags: ['结直肠癌', 'MSI', '免疫治疗'],
        dataCompleteness: 85,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '结直肠' },
            { field: 'msi_status', op: 'equals', value: 'MSI-H' },
            { field: 'has_ngs', op: 'equals', value: '1' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', '姓名', '诊断', 'MSI状态', 'MMR蛋白', 'TMB', 'PD-L1', '免疫治疗方案']
    },
    {
        id: 'ds-004',
        name: '甲状腺癌基因突变谱',
        description: '甲状腺乳头状癌和滤泡状癌的基因突变全景分析数据，包含BRAF、RAS等关键驱动基因。',
        patientCount: 890,
        fieldCount: 78,
        filterCount: 2,
        source: 'upload',
        sourceLabel: '手动上传 (TCGA)',
        creator: '赵博士后',
        creatorAvatar: '赵',
        department: '头颈外科',
        visibility: 'public',
        status: 'active',
        createdAt: '2026-04-01',
        updatedAt: '2026-05-12',
        favorited: false,
        tags: ['甲状腺癌', '基因突变', 'BRAF'],
        dataCompleteness: 78,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '甲状腺' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', '性别', '年龄', '病理类型', 'BRAF V600E', 'RAS突变', '分期']
    },
    {
        id: 'ds-005',
        name: '胃癌腹膜转移预后研究',
        description: '晚期胃癌腹膜转移患者的临床数据和治疗响应数据，用于预后因素分析和治疗策略优化。',
        patientCount: 1560,
        fieldCount: 95,
        filterCount: 6,
        source: 'database',
        sourceLabel: '从基础数据库创建',
        creator: '陈研究员',
        creatorAvatar: '陈',
        department: '肿瘤内科',
        visibility: 'private',
        status: 'active',
        createdAt: '2026-03-28',
        updatedAt: '2026-05-09',
        favorited: false,
        tags: ['胃癌', '腹膜转移', '预后'],
        dataCompleteness: 82,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '胃癌' },
            { field: 'metastasis_site', op: 'contains', value: '腹膜' },
            { field: 'stage', op: 'equals', value: 'IV' },
            { field: 'treatment_type', op: 'contains', value: '化疗' },
            { field: 'has_followup', op: 'equals', value: '1' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', '年龄', '分期', '腹膜转移', '化疗方案', '腹水细胞学', 'PFS', 'OS']
    },
    {
        id: 'ds-006',
        name: '胰腺癌早期筛查队列',
        description: '胰腺癌高危人群的早期筛查数据集，包含影像学、肿瘤标志物和基因风险评分。',
        patientCount: 780,
        fieldCount: 67,
        filterCount: 3,
        source: 'database',
        sourceLabel: '从基础数据库创建',
        creator: '刘主任',
        creatorAvatar: '刘',
        department: '肝胆外科',
        visibility: 'public',
        status: 'active',
        createdAt: '2026-02-15',
        updatedAt: '2026-05-11',
        favorited: false,
        tags: ['胰腺癌', '早期筛查', 'CA19-9'],
        dataCompleteness: 90,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '胰腺' },
            { field: 'ca19_9', op: 'gt', value: '37' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', '年龄', 'CA19-9', 'CEA', '影像特征', 'EUS-FNA结果']
    },
    {
        id: 'ds-007',
        name: '卵巢癌BRCA突变携带者',
        description: '携带BRCA1/2胚系突变的卵巢癌患者数据，用于PARP抑制剂疗效预测研究。',
        patientCount: 456,
        fieldCount: 88,
        filterCount: 4,
        source: 'upload',
        sourceLabel: '手动上传',
        creator: '孙副研究员',
        creatorAvatar: '孙',
        department: '妇科肿瘤',
        visibility: 'private',
        status: 'active',
        createdAt: '2026-04-10',
        updatedAt: '2026-05-07',
        favorited: true,
        tags: ['卵巢癌', 'BRCA', 'PARP抑制剂'],
        dataCompleteness: 75,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '卵巢' },
            { field: 'has_borca1', op: 'equals', value: '1' },
            { field: 'treatment_type', op: 'contains', value: 'PARP' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', 'BRCA1突变', 'BRCA2突变', '分期', 'PARP抑制剂', 'PFS', 'HRD评分']
    },
    {
        id: 'ds-008',
        name: '肝癌靶向治疗响应队列',
        description: '接受索拉非尼/仑伐替尼治疗的晚期肝细胞癌患者数据集，包含治疗响应和耐药机制分析。',
        patientCount: 2100,
        fieldCount: 102,
        filterCount: 5,
        source: 'database',
        sourceLabel: '从基础数据库创建',
        creator: '周研究员',
        creatorAvatar: '周',
        department: '肝胆外科',
        visibility: 'public',
        status: 'active',
        createdAt: '2026-01-25',
        updatedAt: '2026-05-12',
        favorited: false,
        tags: ['肝癌', '靶向治疗', '仑伐替尼'],
        dataCompleteness: 87,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '肝' },
            { field: 'treatment_type', op: 'contains', value: '索拉非尼' },
            { field: 'treatment_type', op: 'contains', value: '仑伐替尼' },
            { field: 'has_followup', op: 'equals', value: '1' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', 'Child-Pugh评分', 'BCLC分期', '治疗方案', 'mRECIST', 'TTR', 'OS']
    },
    {
        id: 'ds-009',
        name: '膀胱癌PD-1免疫治疗',
        description: '接受PD-1/PD-L1免疫检查点抑制剂治疗的晚期尿路上皮癌患者数据。',
        patientCount: 670,
        fieldCount: 94,
        filterCount: 4,
        source: 'database',
        sourceLabel: '从基础数据库创建',
        creator: '吴主任',
        creatorAvatar: '吴',
        department: '泌尿外科',
        visibility: 'public',
        status: 'active',
        createdAt: '2026-03-05',
        updatedAt: '2026-05-06',
        favorited: false,
        tags: ['膀胱癌', 'PD-1', '免疫治疗'],
        dataCompleteness: 83,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '膀胱' },
            { field: 'treatment_type', op: 'contains', value: 'PD-1' },
            { field: 'pd_l1_expression', op: 'gt', value: '10' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', 'PD-L1 CPS', 'TMB', '治疗方案', 'ORR', 'DCR', 'PFS']
    },
    {
        id: 'ds-010',
        name: '肿瘤免疫微环境数据库',
        description: '多癌种肿瘤微环境单细胞测序和空间转录组数据，用于免疫细胞亚群分析和免疫逃逸机制研究。',
        patientCount: 320,
        fieldCount: 134,
        filterCount: 2,
        source: 'upload',
        sourceLabel: '手动上传',
        creator: '张研究员',
        creatorAvatar: '张',
        department: '肿瘤内科',
        visibility: 'private',
        status: 'syncing',
        createdAt: '2026-05-01',
        updatedAt: '2026-05-12',
        favorited: false,
        tags: ['免疫微环境', '单细胞', '空间转录组'],
        dataCompleteness: 45,
        filters: [
            { field: 'has_scRNA', op: 'equals', value: '1' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', '癌种', '细胞亚群比例', 'T细胞浸润', '免疫评分']
    },
    {
        id: 'ds-011',
        name: '儿童白血病基因组学',
        description: 'ALL和AML儿童急性白血病的基因组测序数据，聚焦融合基因和药物敏感性。',
        patientCount: 540,
        fieldCount: 76,
        filterCount: 3,
        source: 'database',
        sourceLabel: '从基础数据库创建',
        creator: '马副研究员',
        creatorAvatar: '马',
        department: '儿科血液',
        visibility: 'public',
        status: 'active',
        createdAt: '2026-02-10',
        updatedAt: '2026-05-04',
        favorited: false,
        tags: ['白血病', '儿童', '融合基因'],
        dataCompleteness: 91,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '白血病' },
            { field: 'age', op: 'lte', value: '18' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', '年龄', '白血病类型', '融合基因', 'MRD', '危险度分层']
    },
    {
        id: 'ds-012',
        name: '脑胶质瘤分子分型数据',
        description: 'WHO CNS5分子分型框架下的胶质瘤数据集，包含IDH、1p19q、MGMT等关键分子标志物。',
        patientCount: 420,
        fieldCount: 82,
        filterCount: 3,
        source: 'database',
        sourceLabel: '从基础数据库创建',
        creator: '郑研究员',
        creatorAvatar: '郑',
        department: '神经外科',
        visibility: 'public',
        status: 'active',
        createdAt: '2026-04-05',
        updatedAt: '2026-05-11',
        favorited: true,
        tags: ['胶质瘤', '分子分型', 'IDH'],
        dataCompleteness: 86,
        filters: [
            { field: 'primary_diagnosis', op: 'contains', value: '胶质瘤' },
            { field: 'has_ngs', op: 'equals', value: '1' },
            { field: 'is_latest', op: 'equals', value: '1' }
        ],
        keyFields: ['患者ID', 'IDH突变', '1p19q共缺失', 'MGMT甲基化', 'WHO分级', 'Ki-67']
    }
];

// 科室选项
var DEPARTMENT_OPTIONS = [
    { value: '', label: '全部科室' },
    { value: '肿瘤内科', label: '肿瘤内科' },
    { value: '乳腺外科', label: '乳腺外科' },
    { value: '头颈外科', label: '头颈外科' },
    { value: '肝胆外科', label: '肝胆外科' },
    { value: '妇科肿瘤', label: '妇科肿瘤' },
    { value: '泌尿外科', label: '泌尿外科' },
    { value: '儿科血液', label: '儿科血液' },
    { value: '神经外科', label: '神经外科' }
];

// 来源选项
var SOURCE_OPTIONS = [
    { value: '', label: '全部来源' },
    { value: 'database', label: '从基础数据库创建' },
    { value: 'upload', label: '手动上传' }
];

// 可见性选项
var VISIBILITY_OPTIONS = [
    { value: '', label: '全部可见性' },
    { value: 'public', label: '公开' },
    { value: 'private', label: '私有' }
];