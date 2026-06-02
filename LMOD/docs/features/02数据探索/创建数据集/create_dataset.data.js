/**
 * 创建数据集 - 模拟数据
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
        id: "his",
        name: "院方 HIS 导出",
        icon: "ph ph-hospital",
        desc: "手动映射",
        type: "HIS_EXPORT"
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

// 模拟已上传文件
const MOCK_FILES = [
    {
        name: "clinical.LUAD.txt",
        size: "128 KB",
        status: "ready",
        statusText: "✅ 就绪"
    },
    {
        name: "mutations.LUAD.maf",
        size: "2.1 MB",
        status: "parsing",
        statusText: "⏳ 解析中"
    }
];

// 模拟字段映射数据
const MOCK_FIELD_MAPPINGS = [
    {
        source: "case_submitter_id",
        target: "dwd_patient.source_patient_id",
        confidence: 0.95,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "gender",
        target: "dwd_patient.gender",
        confidence: 0.98,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "age_at_diagnosis",
        target: "dwd_patient.birth_date",
        confidence: 0.88,
        status: "fuzzy",
        statusLabel: "⚠️确认"
    },
    {
        source: "ajcc_pathologic_stage",
        target: "dwd_diagnosis.stage",
        confidence: 0.92,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "primary_diagnosis",
        target: "dwd_diagnosis.diagnosis_name",
        confidence: 0.90,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "tumor_type",
        target: "dwd_diagnosis.pathology_type",
        confidence: 0.85,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "Hugo_Symbol",
        target: "dwd_ngs_variant.gene_name",
        confidence: 0.96,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "Variant_Classification",
        target: "dwd_ngs_variant.variant_type",
        confidence: 0.82,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "Chromosome",
        target: "dwd_ngs_variant.chromosome",
        confidence: 0.94,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "Start_Position",
        target: "dwd_ngs_variant.position",
        confidence: 0.93,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "Tumor_Seq_Allele2",
        target: "dwd_ngs_variant.alt_allele",
        confidence: 0.89,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "VAF",
        target: "dwd_ngs_variant.vaf",
        confidence: 0.91,
        status: "auto",
        statusLabel: "✅自动"
    },
    {
        source: "sample_type",
        target: "dwd_ngs_variant.sample_type",
        confidence: 0.65,
        status: "fuzzy",
        statusLabel: "⚠️确认"
    },
    {
        source: "vital_status",
        target: "dwd_patient.vital_status",
        confidence: 0.55,
        status: "fuzzy",
        statusLabel: "⚠️确认"
    },
    {
        source: "treatment_type",
        target: "dwd_treatment.treatment_type",
        confidence: 0.72,
        status: "fuzzy",
        statusLabel: "⚠️确认"
    },
    {
        source: "new_custom_field",
        target: null,
        confidence: 0.10,
        status: "unmatch",
        statusLabel: "❌未映射"
    },
    {
        source: "extra_note",
        target: null,
        confidence: 0.05,
        status: "unmatch",
        statusLabel: "❌未映射"
    }
];

// 模拟数据预览（TCGA格式）
const MOCK_PREVIEW_DATA = [
    {
        case_id: "TCGA-55-6543",
        gender: "MALE",
        age_at_diagnosis: "22015",
        primary_diagnosis: "Lung adenocarcinoma, NOS",
        stage: "Stage IIA",
        Hugo_Symbol: "EGFR",
        Variant_Classification: "Missense_Mutation",
        VAF: "0.1245"
    },
    {
        case_id: "TCGA-55-6544",
        gender: "FEMALE",
        age_at_diagnosis: "25480",
        primary_diagnosis: "Lung adenocarcinoma, NOS",
        stage: "Stage IIIA",
        Hugo_Symbol: "TP53",
        Variant_Classification: "Missense_Mutation",
        VAF: "0.3512"
    },
    {
        case_id: "TCGA-55-6545",
        gender: "MALE",
        age_at_diagnosis: "19870",
        primary_diagnosis: "Lung adenocarcinoma, NOS",
        stage: "Stage IB",
        Hugo_Symbol: "KRAS",
        Variant_Classification: "Missense_Mutation",
        VAF: "0.0823"
    },
    {
        case_id: "TCGA-55-6546",
        gender: "FEMALE",
        age_at_diagnosis: "23100",
        primary_diagnosis: "Lung adenocarcinoma, NOS",
        stage: "Stage IVA",
        Hugo_Symbol: "ALK",
        Variant_Classification: "Fusion",
        VAF: "0.0567"
    },
    {
        case_id: "TCGA-55-6547",
        gender: "MALE",
        age_at_diagnosis: "21340",
        primary_diagnosis: "Lung adenocarcinoma, NOS",
        stage: "Stage IIB",
        Hugo_Symbol: "BRAF",
        Variant_Classification: "Missense_Mutation",
        VAF: "0.1102"
    },
    {
        case_id: "TCGA-55-6548",
        gender: "FEMALE",
        age_at_diagnosis: "26780",
        primary_diagnosis: "Lung adenocarcinoma, NOS",
        stage: "Stage IIIA",
        Hugo_Symbol: "EGFR",
        Variant_Classification: "Missense_Mutation",
        VAF: "0.0934"
    },
    {
        case_id: "TCGA-55-6549",
        gender: "MALE",
        age_at_diagnosis: "20450",
        primary_diagnosis: "Lung adenocarcinoma, NOS",
        stage: "Stage IA",
        Hugo_Symbol: "ROS1",
        Variant_Classification: "Fusion",
        VAF: "0.0412"
    },
    {
        case_id: "TCGA-55-6550",
        gender: "FEMALE",
        age_at_diagnosis: "24320",
        primary_diagnosis: "Lung adenocarcinoma, NOS",
        stage: "Stage IIIB",
        Hugo_Symbol: "EGFR",
        Variant_Classification: "Missense_Mutation",
        VAF: "0.1578"
    }
];