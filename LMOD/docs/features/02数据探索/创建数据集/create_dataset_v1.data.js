/**
 * 创建数据集 v1 - 模拟数据
 * 更新: 双路径创建、院方CDR、多sheet简化导入
 */

// 数据来源配置
const DATA_SOURCES = [
    {
        id: "tcga",
        name: "TCGA 公共数据",
        icon: "ph ph-chart-bar",
        desc: "自动映射",
        type: "PUBLIC_DB"
    },
    {
        id: "geo",
        name: "GEO 公共数据",
        icon: "ph ph-globe",
        desc: "半自动映射",
        type: "PUBLIC_DB"
    },
    {
        id: "other_db",
        name: "其他公共数据库",
        icon: "ph ph-database",
        desc: "手动映射",
        type: "PUBLIC_DB"
    },
    {
        id: "cdr",
        name: "院方 CDR 导出",
        icon: "ph ph-hospital",
        desc: "手动映射",
        type: "CDR_EXPORT"
    },
    {
        id: "custom",
        name: "自定义表格",
        icon: "ph ph-table",
        desc: "Excel / CSV",
        type: "MANUAL"
    }
];

// 可见性选项
const VISIBILITY_OPTIONS = [
    {
        id: "private",
        icon: "ph ph-lock",
        title: "仅自己可见",
        desc: "私有数据，仅上传者本人可搜索和使用"
    },
    {
        id: "public",
        icon: "ph ph-users",
        title: "全平台可见",
        desc: "公开数据，所有用户均可搜索和引用"
    }
];

// 模拟标准字段列表（从基础数据库创建路径用）
const STANDARD_FIELDS = [
    { category: "患者信息", fields: [
        { name: "patient_name", label: "患者姓名", table: "dwd_patient", type: "string" },
        { name: "gender", label: "性别", table: "dwd_patient", type: "enum" },
        { name: "birth_date", label: "出生日期", table: "dwd_patient", type: "date" },
        { name: "id_number", label: "身份证号", table: "dwd_patient", type: "string" },
        { name: "ethnicity", label: "民族", table: "dwd_patient", type: "string" },
        { name: "phone", label: "联系电话", table: "dwd_patient", type: "string" },
        { name: "address", label: "家庭地址", table: "dwd_patient", type: "string" },
        { name: "vital_status", label: "生存状态", table: "dwd_patient", type: "enum" }
    ]},
    { category: "诊断信息", fields: [
        { name: "diagnosis_name", label: "主要诊断", table: "dwd_diagnosis", type: "string" },
        { name: "diagnosis_code", label: "诊断编码", table: "dwd_diagnosis", type: "string" },
        { name: "pathology_type", label: "病理类型", table: "dwd_diagnosis", type: "enum" },
        { name: "stage", label: "分期", table: "dwd_diagnosis", type: "enum" },
        { name: "grade", label: "分级", table: "dwd_diagnosis", type: "enum" },
        { name: "diagnosis_date", label: "诊断日期", table: "dwd_diagnosis", type: "date" }
    ]},
    { category: "检查信息", fields: [
        { name: "exam_type", label: "检查类型", table: "dwd_exam", type: "enum" },
        { name: "exam_result", label: "检查结果", table: "dwd_exam", type: "string" },
        { name: "lab_item", label: "检验项目", table: "dwd_lab", type: "string" },
        { name: "lab_value", label: "检验值", table: "dwd_lab", type: "float" },
        { name: "lab_unit", label: "单位", table: "dwd_lab", type: "string" }
    ]},
    { category: "治疗信息", fields: [
        { name: "treatment_type", label: "治疗类型", table: "dwd_treatment", type: "enum" },
        { name: "drug_name", label: "药物名称", table: "dwd_treatment", type: "string" },
        { name: "surgery_name", label: "手术名称", table: "dwd_treatment", type: "string" },
        { name: "treatment_line", label: "治疗线数", table: "dwd_treatment", type: "int" }
    ]},
    { category: "基因信息", fields: [
        { name: "gene_name", label: "基因名", table: "dwd_ngs_variant", type: "string" },
        { name: "variant_type", label: "突变类型", table: "dwd_ngs_variant", type: "enum" },
        { name: "chromosome", label: "染色体", table: "dwd_ngs_variant", type: "string" },
        { name: "position", label: "位置", table: "dwd_ngs_variant", type: "int" },
        { name: "ref_allele", label: "参考等位基因", table: "dwd_ngs_variant", type: "string" },
        { name: "alt_allele", label: "变异等位基因", table: "dwd_ngs_variant", type: "string" },
        { name: "amino_acid_change", label: "氨基酸改变", table: "dwd_ngs_variant", type: "string" },
        { name: "vaf", label: "VAF", table: "dwd_ngs_variant", type: "float" },
        { name: "depth", label: "测序深度", table: "dwd_ngs_variant", type: "int" },
        { name: "clinical_significance", label: "临床意义分级", table: "dwd_ngs_variant", type: "enum" }
    ]}
];

// 模拟已上传文件（多sheet xlsx）
const MOCK_FILES = [
    {
        name: "TCGA_LUAD_完整数据.xlsx",
        size: "1.2 MB",
        status: "ready",
        statusText: "✅ 就绪",
        sheets: [
            { name: "患者信息", layer: "patient", rows: 85, mappedFields: 6 },
            { name: "基因检测", layer: "ngs", rows: 2340, mappedFields: 8 },
            { name: "临床诊断", layer: "diagnosis", rows: 85, mappedFields: 4 }
        ]
    }
];

// 模拟字段映射数据
const MOCK_FIELD_MAPPINGS = {
    "patient": [
        { source: "case_submitter_id", target: "dwd_patient.source_patient_id", confidence: 0.95, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "gender", target: "dwd_patient.gender", confidence: 0.98, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "age_at_diagnosis", target: "dwd_patient.birth_date", confidence: 0.88, status: "fuzzy", statusLabel: "⚠️确认", selected: true },
        { source: "patient_name", target: "dwd_patient.name", confidence: 0.92, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "vital_status", target: "dwd_patient.vital_status", confidence: 0.55, status: "fuzzy", statusLabel: "⚠️确认", selected: true },
        { source: "ethnicity", target: "dwd_patient.ethnicity", confidence: 0.45, status: "unmatch", statusLabel: "❌未映射", selected: false }
    ],
    "ngs": [
        { source: "Hugo_Symbol", target: "dwd_ngs_variant.gene_name", confidence: 0.96, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "Variant_Classification", target: "dwd_ngs_variant.variant_type", confidence: 0.82, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "Chromosome", target: "dwd_ngs_variant.chromosome", confidence: 0.94, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "Start_Position", target: "dwd_ngs_variant.position", confidence: 0.93, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "Tumor_Seq_Allele2", target: "dwd_ngs_variant.alt_allele", confidence: 0.89, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "VAF", target: "dwd_ngs_variant.vaf", confidence: 0.91, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "Amino_Acid_Change", target: "dwd_ngs_variant.amino_acid_change", confidence: 0.85, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "Clinical_significance", target: "dwd_ngs_variant.clinical_significance", confidence: 0.78, status: "fuzzy", statusLabel: "⚠️确认", selected: true },
        { source: "sample_type", target: "dwd_ngs_variant.sample_type", confidence: 0.65, status: "fuzzy", statusLabel: "⚠️确认", selected: true },
        { source: "extra_note", target: null, confidence: 0.05, status: "unmatch", statusLabel: "❌未映射", selected: false }
    ],
    "diagnosis": [
        { source: "ajcc_pathologic_stage", target: "dwd_diagnosis.stage", confidence: 0.92, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "primary_diagnosis", target: "dwd_diagnosis.diagnosis_name", confidence: 0.90, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "tumor_type", target: "dwd_diagnosis.pathology_type", confidence: 0.85, status: "auto", statusLabel: "✅自动", selected: true },
        { source: "tumor_grade", target: "dwd_diagnosis.grade", confidence: 0.80, status: "auto", statusLabel: "✅自动", selected: true }
    ]
};

// 模拟筛选条件（路径A用）
const MOCK_FILTER_CONDITIONS = [
    { field: "diagnosis_name", operator: "contains", value: "肺腺癌", logic: "AND" },
    { field: "gene_name", operator: "equals", value: "EGFR", logic: "AND" },
    { field: "vaf", operator: "gt", value: "0.05", logic: "AND" }
];