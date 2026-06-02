// ==================== 全局状态 ====================
const state = {
    currentFolder: 'lanwei',
    selectedFiles: new Set(),
    uploadFiles: [],
    uploadStep: 1,
    bindDim: 'patient',
    contextFolder: null,
    singleBindFile: null,
    parseConfirmFile: null,
};

// ==================== 文件夹数据（含继承关系） ====================
const folders = [
    {
        id: 'lanwei', name: '兰卫医学', patient: null, children: [
            {
                id: 'shanghai1', name: '上海-上海市第一人民医院合作项目', patient: '王静梅', children: [
                    { id: 'shanghai1-wgs', name: 'WGS', patient: '王静梅', patientInherited: true, children: [] },
                    { id: 'shanghai1-rna', name: 'RNA', patient: '王静梅', patientInherited: true, children: [] },
                ]
            },
            { id: 'shanghai2', name: '上海-长海医院合作项目', patient: null, children: [] },
            {
                id: 'demo3', name: '演示数据3.0', patient: null, children: [
                    { id: 'demo3-sub1', name: 'WGS_2024Q1', patient: '蒋强勇', children: [] },
                    { id: 'demo3-sub2', name: 'RNA_2024Q1', patient: null, children: [] },
                ]
            },
            { id: 'test', name: '测试', patient: null, children: [] },
        ]
    }
];

// ==================== 模拟文件数据 ====================
const files = [
    { id: 1, name: 'SEQ2024048_R1.fastq.gz', format: 'fastq.gz', size: '4131.59', tag: 'RNA-seq', source: '本地上传', category: '转录组学', patient: '王静梅', vendor: '华大遗传', status: 'bound', pairId: 2, folder: 'shanghai1' },
    { id: 2, name: 'SEQ2024048_R2.fastq.gz', format: 'fastq.gz', size: '4131.59', tag: 'RNA-seq', source: '本地上传', category: '转录组学', patient: '王静梅', vendor: '华大遗传', status: 'bound', pairId: 1, folder: 'shanghai1' },
    { id: 3, name: 'Patient_A_variants.vcf', format: 'vcf', size: '28456.32', tag: 'WES', source: '厂商回传', category: '分子病理', patient: '蒋强勇', vendor: '海普', status: 'parsed', pairId: null, folder: 'demo3-sub1' },
    { id: 4, name: 'Patient_B_variants.vcf', format: 'vcf', size: '19234.10', tag: 'WGS', source: '厂商回传', category: '分子病理', patient: null, vendor: '华大遗传', status: 'pending', pairId: null, folder: 'lanwei' },
    { id: 5, name: '临床记录_2024Q1.xlsx', format: 'xlsx', size: '524.78', tag: '-', source: '本地上传', category: '临床记录', patient: '王静梅', vendor: '-', status: 'bound', pairId: null, folder: 'shanghai1' },
    { id: 6, name: 'RNA_seq_sample.bam', format: 'bam', size: '156789.45', tag: 'RNA-seq', source: '本地上传', category: '转录组学', patient: '蒋强勇', vendor: '华大遗传', status: 'bound', pairId: null, folder: 'demo3-sub1' },
    { id: 7, name: 'Sample_C_R1.fastq.gz', format: 'fastq.gz', size: '3200.00', tag: 'WGS', source: '本地上传', category: '转录组学', patient: null, vendor: '-', status: 'pending', pairId: 8, folder: 'test' },
    { id: 8, name: 'Sample_C_R2.fastq.gz', format: 'fastq.gz', size: '3200.00', tag: 'WGS', source: '本地上传', category: '转录组学', patient: null, vendor: '-', status: 'pending', pairId: 7, folder: 'test' },
    { id: 9, name: 'ORPHAN_R1.fastq.gz', format: 'fastq.gz', size: '1500.00', tag: '-', source: '本地上传', category: '-', patient: null, vendor: '-', status: 'pending', pairId: null, folder: 'test' },
];

// ==================== 患者数据 ====================
const patients = [
    { id: 'p1', name: '王静梅', code: '2024-001' },
    { id: 'p2', name: '蒋强勇', code: '2024-002' },
    { id: 'p3', name: '张三', code: '2024-003' },
    { id: 'p4', name: '李四', code: '2024-004' },
    { id: 'p5', name: '王五', code: '2024-005' },
];

// ==================== 分类数据 ====================
const categories = [
    { id: 'c1', name: '转录组学', icon: 'ph-dna', color: 'text-purple-500' },
    { id: 'c2', name: '基因组学', icon: 'ph-dna', color: 'text-blue-500' },
    { id: 'c3', name: '分子病理', icon: 'ph-microscope', color: 'text-rose-500' },
    { id: 'c4', name: '临床记录', icon: 'ph-file-text', color: 'text-green-500' },
    { id: 'c5', name: '影像数据', icon: 'ph-x-ray', color: 'text-amber-500' },
];

// ==================== 厂商数据 ====================
const vendors = [
    { id: 'v1', name: '华大遗传' },
    { id: 'v2', name: '海普' },
    { id: 'v3', name: '诺禾致源' },
    { id: 'v4', name: '贝瑞基因' },
    { id: 'v5', name: '安诺优达' },
];

// ==================== 标签数据 ====================
const tags = ['WES', 'WGS', 'RNA-seq', 'ATAC-seq', 'ChIP-seq', '甲基化', '单细胞', '空间转录组'];

// ==================== 文件扩展名 → 分类映射 ====================
const extCategoryMap = {
    'vcf': '分子病理',
    'fastq.gz': '转录组学',
    'fastq': '转录组学',
    'bam': '基因组学',
    'sam': '基因组学',
    'xlsx': '临床记录',
    'csv': '临床记录',
    'xls': '临床记录',
    'dcm': '影像数据',
    'nii': '影像数据',
};

// ==================== FASTQ 配对正则 ====================
const pairPatterns = [
    { forward: /(.+)_R1\.(fastq\.gz|fq\.gz)$/i, reverse: /(.+)_R2\.(fastq\.gz|fq\.gz)$/i },
    { forward: /(.+)_1\.(fastq\.gz|fq\.gz)$/i, reverse: /(.+)_2\.(fastq\.gz|fq\.gz)$/i },
    { forward: /(.+)_forward\.(fastq\.gz|fq\.gz)$/i, reverse: /(.+)_reverse\.(fastq\.gz|fq\.gz)$/i },
];
