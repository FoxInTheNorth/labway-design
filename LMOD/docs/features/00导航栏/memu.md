# 菜单权限管理 - 菜单结构重构方案

## 说明

本文档基于旧版菜单权限管理中的完整菜单结构，按照新导航栏设计进行重组、重命名和功能补充。  
**日期**：2026-05-11  
**关联文档**：[prd.md](./prd.md)、[plan.md](./plan.md)

---

## 一、旧菜单结构（原始）

```
数据集
├── 数据集
├── 数据集列表
├── 数据集详情
├── 首页待办列表
└── 数据集-分析

横断面数据
├── 横断面数据
├── 横断面查看列表
└── 比较组

病例收藏
└── 病例收藏

数据管理
├── 文件管理
├── 回收站
├── 数据集管理
├── 基础数据库
├── 查看数据集
├── 新增数据集
├── 数据集审核
│   ├── 数据集-待初审
│   ├── 数据集-病历详情
│   ├── 数据集-待复审
│   ├── 数据集-已审核
│   └── 数据集-已发起
├── 基础数据库-病历详情
├── 数据集回收站
└── 知识库
    ├── 基因解析（+编辑）
    ├── 突变解析（+编辑）
    ├── 药物信息（+编辑）
    └── 靶向药物（+编辑）

科研队列
├── 科研队列
├── 科研对接-编辑
└── 科研队列-详细

数据队列
└── 图形分析

系统管理
├── 组织管理
├── 角色管理
├── 菜单管理
├── 后台管理
├── 登录日志
└── 操作日志
```

---

## 二、新菜单结构（按导航栏设计重组）

### 2.1 工作台（一级菜单）

> 独立一级菜单，无下拉子菜单，页面内含两个 Tab。

| 菜单 ID | 菜单名称 | 页面/组件 | 说明 |
|---------|---------|----------|------|
| `workbench` | 工作台 | WorkbenchView | 一级菜单 |
| `workbench.platform` | 平台概览 | PlatformOverview | KPI、快捷入口、全局检索 |
| `workbench.personal` | 我的工作台 | PersonalWorkbench | 待办任务、最近访问、我的收藏 |

**变更说明**：
- `首页待办列表` → 移入 `我的工作台` 页面内，不再是独立菜单项
- 病例收藏 → 合并至 `我的工作台 > 我的收藏`

---

### 2.2 数据探索（一级菜单）

> 合并原"数据集"、"横断面数据"、"病例收藏"，统一为数据探索模块。

| 菜单 ID | 菜单名称 | 页面/组件 | 权限说明 |
|---------|---------|----------|---------|
| `exploration` | 数据探索 | — | 一级菜单标题 |
| `exploration.dataset` | 数据集列表 | DatasetList | 所有角色 |
| `exploration.dataset.create` | 创建数据集 | CreateDataset | 所有角色（需创建权限） |
| `exploration.dataset.detail` | 数据集详情 | DatasetDetail | 所有角色 |
| `exploration.dataset.compare` | 比较组 | CompareGroup | 所有角色 |
| `exploration.dataset.analysis` | 数据集分析 | DatasetAnalysis | 所有角色 |
| `exploration.crossSection` | 横断面数据 | CrossSectionList | 所有角色 |
| `exploration.crossSection.detail` | 横断面详情 | CrossSectionDetail | 所有角色 |
| `exploration.geneSearch` | 基因位点检索 | GeneSearch | 所有角色 |
| `exploration.basicDB` | 基础数据库 | BasicDatabase | **仅管理员** |
| `exploration.basicDB.detail` | 基础数据库-患者详情 | BasicDBPatientDetail | **仅管理员** |

**变更说明**：

| 旧菜单 | 新菜单 ID | 变更类型 | 理由 |
|--------|----------|---------|------|
| 数据集 > 数据集列表 | exploration.dataset | 移入 | 统一归入数据探索 |
| 数据集 > 数据集详情 | exploration.dataset.detail | 移入 | 同上 |
| 数据集 > 数据集-分析 | exploration.dataset.analysis | 移入 | 同上 |
| 横断面数据 > 横断面查看列表 | exploration.crossSection | 移入 + 重命名 | 归入数据探索 |
| 横断面数据 > 比较组 | exploration.dataset.compare | 移入 | 改为数据集子功能 |
| 病例收藏 | workbench.personal（收藏列表） | 合并 | 移入个人工作台 |
| 数据管理 > 基础数据库 | exploration.basicDB | 移入 | 属于"看数据"，非"管数据" |
| 数据管理 > 基础数据库-病历详情 | exploration.basicDB.detail | 移入 | 基础数据库子页面 |
| —（新增） | exploration.geneSearch | **新增** | 跨库基因位点精准检索 |

---

### 2.3 队列研究（一级菜单）

> 合并原"科研队列"、"数据队列"，统一为队列研究模块。

| 菜单 ID | 菜单名称 | 页面/组件 | 权限说明 |
|---------|---------|----------|---------|
| `cohort` | 队列研究 | — | 一级菜单标题 |
| **队列管理** | | | |
| `cohort.list` | 队列列表 | CohortList | 所有角色 |
| `cohort.list.detail` | 队列详情 | CohortDetail | 所有角色 |
| `cohort.list.edit` | 编辑队列 | CohortEdit | 队列 Owner / Admin |
| `cohort.list.enrollmentConfig` | 入排标准配置 | EnrollmentConfig | 队列 Owner |
| `cohort.list.status` | 队列状态管理 | CohortStatus | 队列 Owner |
| `cohort.list.archive` | 队列归档 | CohortArchive | Admin |
| **入组管理** | | | |
| `cohort.enrollment` | 入组列表 | EnrollmentList | 所有角色 |
| `cohort.enrollment.review` | 入组审核 | EnrollmentReview | 审核人 |
| `cohort.enrollment.manualAdd` | 手动入组 | ManualEnroll | 队列 Owner |
| `cohort.enrollment.criteria` | 入排标准管理 | CriteriaManage | 队列 Owner |
| **CRF 表单**（预留） | | | |
| `cohort.crf` | CRF 表单 | CRFForms | 所有角色（待开发） |
| `cohort.crf.design` | CRF 设计 | CRFDesign | 研究者（待开发） |
| `cohort.crf.fill` | CRF 填写 | CRFFill | 研究者（待开发） |
| `cohort.crf.review` | CRF 质控 | CRFReview | 质控员（待开发） |
| **随访管理** | | | |
| `cohort.followup` | 随访列表 | FollowupList | 所有角色 |
| `cohort.followup.plan` | 随访计划 | FollowupPlan | 队列 Owner |
| `cohort.followup.record` | 随访记录 | FollowupRecord | 研究者 |
| `cohort.followup.dashboard` | 随访看板 | FollowupDashboard | 所有角色 |
| **分析结果** | | | |
| `cohort.analysis` | 分析结果 | AnalysisResult | 所有角色 |
| `cohort.analysis.task` | 分析任务管理 | AnalysisTask | 所有角色 |
| `cohort.analysis.detail` | 分析报告详情 | AnalysisDetail | 所有角色 |
| **权限审计** | | | |
| `cohort.permission` | 权限审计 | PermissionAudit | Admin |
| `cohort.permission.grant` | 权限授予 | PermissionGrant | Admin |
| `cohort.permission.revoke` | 权限回收 | PermissionRevoke | Admin |

**变更说明**：

| 旧菜单 | 新菜单 ID | 变更类型 | 理由 |
|--------|----------|---------|------|
| 科研队列 | cohort.list | 重命名 | "科研队列"→"队列列表" |
| 科研对接-编辑 | cohort.list.edit | 重命名 | "科研对接"语义不清→"编辑队列" |
| 科研队列-详细 | cohort.list.detail | 移入 | 改为队列列表子页面 |
| 数据队列 > 图形分析 | cohort.analysis | 合并 + 重命名 | "数据队列"→"分析结果" |
| —（新增） | cohort.enrollment.* | **新增** | 入组管理独立功能区 |
| —（新增） | cohort.crf.* | **新增** | CRF 表单（预留） |
| —（新增） | cohort.followup.* | **新增** | 随访管理 |
| 人群管理（原文件夹） | cohort.enrollment | 对齐 | 与文件夹命名统一 |

---

### 2.4 数据管理（一级菜单）

> 范围收窄为"写操作"：文件管理、审批、调度。

| 菜单 ID | 菜单名称 | 页面/组件 | 权限说明 |
|---------|---------|----------|---------|
| `management` | 数据管理 | — | 一级菜单标题 |
| **文件与数据** | | | |
| `management.file` | 文件管理 | FileManage | 所有角色 |
| `management.file.upload` | 文件上传 | FileUpload | 所有角色 |
| `management.file.bind` | 文件绑定 | FileBind | 所有角色 |
| `management.file.search` | 文件检索 | FileSearch | 所有角色 |
| `management.file.recycle` | 回收站 | RecycleBin | 所有角色 |
| `management.approval` | 数据集审批 | DatasetApproval | 审批人 |
| `management.approval.pending1` | 待初审 | PendingFirstReview | 一审人 |
| `management.approval.pending2` | 待复审 | PendingSecondReview | 二审人（领导） |
| `management.approval.patientDetail` | 审批-患者详情 | ApprovalPatientDetail | 审批人 |
| `management.approval.approved` | 已审核列表 | ApprovedList | 审批人 |
| `management.approval.initiated` | 已发起列表 | InitiatedList | 数据集创建者 |
| `management.approval.recycle` | 数据集回收站 | DatasetRecycle | Admin |
| `management.schedule` | 调度管理 | ScheduleManage | **仅管理员** |

**变更说明**：

| 旧菜单 | 新菜单 ID | 变更类型 | 理由 |
|--------|----------|---------|------|
| 数据管理 > 文件管理 | management.file | 不变 | — |
| 数据管理 > 回收站 | management.file.recycle | 移入 | 改为文件管理子功能 |
| 数据管理 > 数据集管理 | management.approval | 重命名 | "数据集管理"→"数据集审批" |
| 数据集-待初审 | management.approval.pending1 | 重命名 | 去掉"数据集-"前缀 |
| 数据集-待复审 | management.approval.pending2 | 重命名 | 同上 |
| 数据集-已审核 | management.approval.approved | 重命名 | 同上 |
| 数据集-已发起 | management.approval.initiated | 重命名 | 同上 |
| 数据集-病历详情 | management.approval.patientDetail | 重命名 | 同上 |
| 数据集回收站 | management.approval.recycle | 重命名 | 改为审批子功能 |
| 查看数据集 | exploration.dataset | 移除 | 已移入数据探索 |
| 新增数据集 | exploration.dataset.create | 移除 | 已移入数据探索 |
| —（新增） | management.schedule | **移入** | 从系统管理移入（仅管理员） |

---

### 2.5 系统管理（一级菜单）

> 范围收窄：移出调度管理，合并日志。

| 菜单 ID | 菜单名称 | 页面/组件 | 权限说明 |
|---------|---------|----------|---------|
| `system` | 系统管理 | — | 一级菜单标题 |
| **组织与权限** | | | |
| `system.org` | 组织管理 | OrgManage | Admin |
| `system.role` | 角色管理 | RoleManage | Admin |
| `system.user` | 用户管理 | UserManage | Admin |
| `system.menu` | 菜单管理 | MenuManage | Admin |
| **审计与配置** | | | |
| `system.audit` | 审计日志 | AuditLog | Admin |
| `system.audit.login` | 登录日志 | LoginLog | Admin |
| `system.audit.operation` | 操作日志 | OperationLog | Admin |
| `system.config` | 系统配置 | SystemConfig | Admin |

**变更说明**：

| 旧菜单 | 新菜单 ID | 变更类型 | 理由 |
|--------|----------|---------|------|
| 组织管理 | system.org | 不变 | — |
| 角色管理 | system.role | 不变 | — |
| 菜单管理 | system.menu | 不变 | — |
| 后台管理 | system.config | 重命名 | "后台管理"→"系统配置" |
| 登录日志 | system.audit.login | 移入 | 合并至审计日志下 |
| 操作日志 | system.audit.operation | 移入 | 合并至审计日志下 |
| —（新增） | system.user | **新增** | 用户管理独立菜单项 |
| 调度管理 | management.schedule | **移除** | 已移入数据管理 |

---

## 三、知识库菜单处理方案

### 3.1 旧结构

```
数据管理
└── 知识库
    ├── 基因解析（+编辑）
    ├── 突变解析（+编辑）
    ├── 药物信息（+编辑）
    └── 靶向药物（+编辑）
```

### 3.2 新方案：移除独立菜单，改为页面内上下文组件

知识库不再作为导航菜单存在，改为**全局知识面板（Knowledge Panel）**，在具体业务页面中按需触发。

| 触发场景 | 知识库内容 | 触发方式 |
|---------|-----------|---------|
| 基因位点检索结果中查看某变异 | 突变解析 | 结果行「📖」图标 → 右侧滑出面板 |
| CRF 表单填写药物字段 | 药物信息 / 靶向药物 | 字段旁「📖」图标 → 侧栏 |
| 患者详情页查看基因注释 | 基因解析 | 基因名 hover 弹窗 |
| 队列入组配置基因条件 | 基因解析 | 搜索框自动补全 + hover |
| 数据集筛选条件选择药物 | 药物信息 / 靶向药物 | 条件值旁「📖」图标 |

### 3.3 知识库管理入口

知识库数据的**编辑管理**功能（增删改）保留在系统管理中：

| 菜单 ID | 菜单名称 | 页面/组件 | 权限说明 |
|---------|---------|----------|---------|
| `system.knowledge` | 知识库管理 | KnowledgeManage | Admin |
| `system.knowledge.gene` | 基因解析管理 | GeneKnowledge | Admin |
| `system.knowledge.mutation` | 突变解析管理 | MutationKnowledge | Admin |
| `system.knowledge.drug` | 药物信息管理 | DrugKnowledge | Admin |
| `system.knowledge.targeted` | 靶向药物管理 | TargetedDrugKnowledge | Admin |

> **设计理由**：知识库的"浏览"是上下文行为（跟着数据走），"编辑"是管理行为（管理员维护数据）。二者分离。

---

## 四、完整新菜单树

```
工作台（workbench）
├── 平台概览
└── 我的工作台

数据探索（exploration）
├── 数据集列表
│   ├── 创建数据集
│   ├── 数据集详情
│   ├── 比较组
│   └── 数据集分析
├── 横断面数据
│   └── 横断面详情
├── 基因位点检索                ← 新增独立页面
└── 基础数据库                  ← 仅管理员
    └── 基础数据库-患者详情

队列研究（cohort）
├── 队列管理
│   ├── 队列列表
│   ├── 队列详情
│   ├── 编辑队列
│   ├── 入排标准配置
│   ├── 队列状态管理
│   └── 队列归档
├── 入组管理
│   ├── 入组列表
│   ├── 入组审核
│   ├── 手动入组
│   └── 入排标准管理
├── CRF 表单（预留）
│   ├── CRF 设计
│   ├── CRF 填写
│   └── CRF 质控
├── 随访管理
│   ├── 随访列表
│   ├── 随访计划
│   ├── 随访记录
│   └── 随访看板
├── 分析结果
│   ├── 分析任务管理
│   └── 分析报告详情
└── 权限审计
    ├── 权限授予
    └── 权限回收

数据管理（management）
├── 文件管理
│   ├── 文件上传
│   ├── 文件绑定
│   ├── 文件检索
│   └── 回收站
├── 数据集审批
│   ├── 待初审
│   ├── 待复审
│   ├── 审批-患者详情
│   ├── 已审核列表
│   ├── 已发起列表
│   └── 数据集回收站
└── 调度管理                     ← 仅管理员

系统管理（system）
├── 组织管理
├── 角色管理
├── 用户管理                      ← 新增
├── 菜单管理
├── 知识库管理                    ← 从数据管理移入（仅管理员）
│   ├── 基因解析管理
│   ├── 突变解析管理
│   ├── 药物信息管理
│   └── 靶向药物管理
├── 审计日志
│   ├── 登录日志
│   └── 操作日志
└── 系统配置                      ← 原"后台管理"
```

---

## 五、变更汇总表

| 变更类型 | 数量 | 说明 |
|---------|------|------|
| 重命名 | 12 项 | 如"数据集管理"→"数据集审批"、"后台管理"→"系统配置" |
| 移入 | 8 项 | 如"基础数据库"移入数据探索，"调度管理"移入数据管理 |
| 新增 | 15 项 | 如基因位点检索、入组管理、CRF表单、用户管理等 |
| 合并 | 4 项 | 如登录日志+操作日志→审计日志，科研队列+数据队列→队列研究 |
| 移除菜单 | 6 项 | 知识库菜单从导航移除（改为页面内组件）；病例收藏移入工作台 |

---

## 六、权限矩阵（简化版）

| 菜单 | 普通研究者 | 审批人 | 队列 Owner | 数据管理员 | 管理员 |
|------|-----------|--------|-----------|-----------|--------|
| 工作台 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 数据探索 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 基因位点检索 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 基础数据库 | ❌ | ❌ | ❌ | ✅ | ✅ |
| 队列研究 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 入组审核 | ❌ | ✅ | ❌ | ❌ | ✅ |
| CRF 表单 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 随访管理 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 数据管理 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 数据集审批 | ❌ | ✅ | ❌ | ✅ | ✅ |
| 调度管理 | ❌ | ❌ | ❌ | ❌ | ✅ |
| 系统管理 | ❌ | ❌ | ❌ | ❌ | ✅ |
| 知识库管理 | ❌ | ❌ | ❌ | ❌ | ✅ |