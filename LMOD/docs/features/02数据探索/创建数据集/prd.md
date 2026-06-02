# 数据集创建与手动上传 产品需求文档

## 1. 模块定位

数据集是基础数据库的"筛选视图"，用于将基础数据库中海量字段按需筛选，形成可搜索、可分析的数据子集。数据集不独立存储数据，而是基于基础数据库中的标准分表进行筛选查询。

手动上传是数据入库的入口之一，与院方CDR同步并列为两大数据来源。手动上传的数据经过标准化映射后写入基础数据库，成为可被所有数据集和队列引用的公共资产。

---

## 2. 数据导入流程

### 2.1 创建方式

数据集创建支持**双路径**：

| 路径 | 说明 | 适用场景 |
|------|------|----------|
| 从基础数据库创建 | 浏览标准字段，勾选+设定筛选条件，创建数据集视图 | 数据已存在于系统中（推荐） |
| 上传表格数据 | 从外部文件导入表格数据，映射后写入基础数据库并创建数据集 | 外部数据源导入 |

### 2.2 数据来源类型（上传表格路径）

| 类型 | 说明 | 映射方式 | 示例 |
|------|------|----------|------|
| TCGA公共数据 | 自动识别，预设映射规则 | 自动映射+人工确认 | TCGA-LUAD, TCGA-LUSC |
| GEO公共数据 | 需配置映射规则 | 半自动映射 | GSE12345 |
| 其他公共数据库 | 需首次配置映射规则 | 手动映射 | ICGC, cBioPortal |
| 院方CDR导出 | 字段格式与院方CDR系统相关 | 手动映射 | Excel/CSV导出 |
| 自定义表格 | 用户自行整理的数据 | 手动映射 | Excel/CSV |

### 2.3 路径A：从基础数据库创建

```
Step 1A: 选择字段（从2000个标准字段中勾选，最多300个）
    ├── 按分类浏览（患者/诊断/检查/治疗/基因等）
    ├── 搜索字段名
    └── 快捷选择（全选某分类）
    ↓
Step 1B: 设定筛选条件（可选）
    ├── 选择字段 + 操作符 + 值
    ├── 支持AND/OR逻辑组合
    └── 实时预览匹配记录数
    ↓
Step 2: 设置数据集名称 + 可见性
    ↓
Step 3: 确认创建（数据集视图，不导入新数据）
```

### 2.4 路径B：上传表格（先上传后映射）

采用**先上传后映射**策略：用户直接上传表格文件，系统自动读取表头并推荐映射，用户确认后写入基础数据库并创建数据集。

支持**多sheet页xlsx**导入：系统自动识别每个sheet的数据类型（患者层/诊断层/基因层等），每个sheet独立做字段映射，通过共同字段（如患者ID/姓名）自动推断关联关系，无需用户手动维护。

```
Step 1: 选择数据来源类型 + 上传表格文件
    ↓
Step 2: 系统自动检测文件格式，读取表头
    ├── 单sheet文件 → 直接读取
    └── 多sheet xlsx → 逐sheet读取，自动识别数据类型
    ↓
Step 3: 加载对应适配器的预设映射规则
    ├── TCGA → 内置映射字典
    ├── 其他已知数据源 → 已配置映射规则
    └── 未知数据源 → 基于字段名模糊匹配推荐
    ↓
Step 4: 用户确认/调整映射（每个sheet独立映射）
    ↓
Step 5: 设置可见性 + 数据集名称
    ↓
Step 6: 执行映射，写入基础数据库
    ↓
Step 7: 自动创建数据集，关联导入的数据
```

### 2.5 数据集创建界面

```
┌──────────────────────────────────────────────────────────┐
│ 创建数据集                                               │
│                                                          │
│ 选择创建方式:                                            │
│ ┌──────────────────────────┐ ┌────────────────────────┐ │
│ │  📊 从基础数据库创建     │ │ 📤 上传表格数据       │ │
│ │  选择字段+条件→创建视图  │ │  上传Excel→映射→创建  │ │
│ └──────────────────────────┘ └────────────────────────┘ │
│                                                          │
│ 数据来源(上传路径):                                      │
│ ○ TCGA公共数据 (自动映射)                                 │
│ ○ GEO公共数据                                            │
│ ○ 其他公共数据库                                          │
│ ○ 院方CDR导出数据                                         │
│ ● 自定义表格 (Excel/CSV)                                  │
│                                                          │
│ 上传表格:                                                │
│ ┌──────────────────────────────────────────────┐        │
│ │  拖拽Excel/CSV文件到此处，或 [点击选择文件]   │        │
│ │  支持: .xlsx (多sheet) .csv .tsv             │        │
│ └──────────────────────────────────────────────┘        │
│                                                          │
│ 数据可见性:                                              │
│ ● 仅自己可见 (私有)                                      │
│ ○ 全平台可见 (公开)                                      │
│                                                          │
│ [开始上传]                                               │
└──────────────────────────────────────────────────────────┘
```

### 2.6 字段映射界面

```
┌──────────────────────────────────────────────────────────┐
│ 字段映射                                                 │
│                                                          │
│ 数据层: [Sheet1 患者信息 ▼] [Sheet2 基因检测] [Sheet3]   │
│                                                          │
│ 检测到15个字段                                           │
│                                                          │
│ 源字段名        目标标准表.字段        置信度    状态      │
│ ──────────────────────────────────────────────────────── │
│ patient_name    dwd_patient.name       0.95    [✅自动]  │
│ gender          dwd_patient.gender     0.98    [✅自动]  │
│ age             dwd_patient.birth_date 0.88    [⚠️确认] │
│ 基因名          dwd_ngs.gene_name      0.85    [⚠️确认] │
│ mutation_type   dwd_ngs.variant_type   0.80    [⚠️确认] │
│ vaf             dwd_ngs.vaf            0.92    [✅自动]  │
│ clinical_sig    dwd_ngs.clinical_sig   0.78    [⚠️确认] │
│ sample_type     [未匹配]               0.30    [❌未映射]│
│ custom_field    [未匹配]               0.10    [❌未映射]│
│                                                          │
│ 未映射字段处理:                                          │
│ ○ 写入扩展字段表 (JSON存储，灵活扩展)                     │
│ ● 忽略这些字段                                           │
│                                                          │
│ [确认映射] [手动调整] [忽略未映射字段]                     │
└──────────────────────────────────────────────────────────┘
```

### 2.7 多Sheet页导入

#### 自动识别规则

| Sheet内容特征 | 识别为 | 目标表 |
|--------------|--------|--------|
| 包含 patient_name, gender, age 等 | 患者层 | dwd_patient |
| 包含 diagnosis, stage, pathology_type 等 | 诊断层 | dwd_diagnosis |
| 包含 Hugo_Symbol, gene_name, VAF 等 | 基因层 | dwd_ngs_variant |
| 包含 drug_name, treatment_type 等 | 治疗层 | dwd_treatment |
| 无法识别 | 未分类 | 用户手动选择目标层 |

#### 关联自动推断

系统通过Sheet间的共同字段名自动推断关联关系：
- Sheet1 有 `patient_name`，Sheet2 也有 `patient_name` → 自动关联
- 无需用户手动指定外键关系

---

## 3. 数据存储架构

### 3.1 私有沙箱

```sql
CREATE TABLE ds_private_sandbox (
    id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
    owner_id            VARCHAR(100),
    dataset_name        VARCHAR(200),
    raw_data            MEDIUMTEXT,
    mapped_data         MEDIUMTEXT,
    source_type         VARCHAR(50),
    adapter_id          BIGINT,
    record_count        INT,
    field_count         INT,
    status              VARCHAR(20),
    visibility          VARCHAR(20) DEFAULT 'private',
    created_at          DATETIME,
    updated_at          DATETIME
);
```

### 3.2 基础数据库写入

```sql
ALTER TABLE dwd_patient ADD COLUMN
    data_owner_id       VARCHAR(100),
    data_visibility     VARCHAR(20),
    source_upload_id    BIGINT;
```

### 3.3 未映射字段处理

```sql
CREATE TABLE dwd_extension_fields (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    record_table    VARCHAR(100),
    record_id       BIGINT,
    field_name      VARCHAR(200),
    field_value     TEXT,
    field_type      VARCHAR(20),
    INDEX idx_record (record_table, record_id)
);
```

---

## 4. 数据集模型

### 4.1 核心概念

- **数据集 = 基础数据库的筛选视图**，不独立存储数据
- 数据集定义：选择哪些字段可搜索 + 筛选条件
- 最多支持选择300个字段（从基础数据库的2000个字段中选择）

### 4.2 数据集表结构

```sql
CREATE TABLE dim_dataset (
    dataset_id          BIGINT PRIMARY KEY,
    dataset_name        VARCHAR(200),
    owner_id            VARCHAR(100),
    description         TEXT,
    selected_fields     TEXT,
    field_count         INT,
    data_scope          VARCHAR(20),
    base_filter         TEXT,
    source_sandbox_id   BIGINT,
    source_upload_id    BIGINT,
    status              VARCHAR(20),
    created_at          DATETIME,
    updated_at          DATETIME
);
```

### 4.3 数据集创建流程

```
路径A：从基础数据库创建
├── 用户浏览字段列表，勾选最多300个
├── 可设定简单筛选条件（类似纳排）
├── 保存为数据集视图
└── 适用于：数据已在系统中

路径B：通过上传表格创建
├── 用户上传文件 → 映射 → 系统自动创建数据集
├── 字段 = 映射成功的标准字段（最多300个）
└── 适用于：外部数据导入
```

---

## 5. 权限控制

### 5.1 两态可见性

| 状态 | 说明 | 搜索范围 |
|------|------|----------|
| 私有 (private) | 仅上传者本人可见 | 仅本人的私有数据 |
| 公开 (public) | 全平台可见 | 所有用户均可搜索到 |

### 5.2 队列内权限

队列有自己的成员角色体系（PI/协调员/研究员/观察员），与数据可见性独立控制。

---

## 6. 与队列的关系

```
数据集（筛选视图）
    ↓ 用户创建队列时选择"从数据集导入"
队列（纳排+锁定+随访）
    ↓ 入组时对索引表做snapshot
队列快照（永久锁定的基线数据）
```

队列创建时的数据来源：
1. 从数据集导入（通过纳排条件筛选）- 默认推荐
2. 从现有队列复制
3. 手动导入患者ID列表
4. 空队列手动添加