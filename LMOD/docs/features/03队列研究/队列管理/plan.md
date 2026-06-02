# 科研队列管理模块研发计划（队列管理 + 成员管理 + 纳排条件）

## 前端研发计划（预计 11.5 人天）

| 序号 | 任务 | 预估工时 | 依赖 | 说明 |
|------|------|---------|------|------|
| F1 | 队列列表页骨架 + 顶部导航 | 0.5d | - | 页面布局、顶部导航（科研看板/数据集管理/科研队列/系统配置）、页面标题与操作栏（完整向导创建+新建队列按钮） |
| F2 | 队列列表筛选栏 + 统计卡片 | 0.5d | 后端 API | 队列状态/研究类型下拉筛选 + 关键词搜索；4 个统计渐变卡片（全部队列/开放入组中/已锁定/总入组人数） |
| F3 | 队列卡片列表 + 分页 | 0.5d | 后端 API | 三列网格布局，每张卡片包含：队列名称、创建时间、负责人、状态标签、描述、入组进度条、人数/随访截止；底部下拉菜单（编辑设置/成员管理/锁定数据/归档）；分页组件 |
| F4 | 队列详情页骨架 + 头部信息 | 0.5d | 后端 API | 渐变背景头部、面包屑导航、队列名称+状态标签、操作按钮组（编辑设置/人群管理/成员管理/锁定数据）、元信息行（负责人/研究类型/创建时间/上次活动/IRB编号） |
| F5 | 详情页标签页导航（5个Tab） | 0.5d | - | el-tabs 组件：概览/人群管理/纳排条件/成员管理/活动日志，Tab 切换逻辑 |
| F6 | 概览 Tab（入组进度 + 研究描述 + 近期活动） | 1d | 后端 API | 4 个入组统计卡片（当前入组/目标样本量/剩余名额/完成率）+ 进度条；研究描述卡片（描述/研究类型/伦理批件号/随访截止）；近期活动时间线（5条，带类型图标） |
| F7 | 人群管理 Tab（状态统计 + 快捷操作 + 待审核列表） | 1d | 后端 API | 6 个人群状态统计卡片（全部/待审核/已入组/活跃随访/筛查失败/其他）；3 个快捷操作卡片（入组审核/人群分组/批量导入）跳转至人群管理页；待审核患者表格（el-table，列：患者ID/姓名/性别/年龄/诊断/入组时间） |
| F8 | 纳排条件 Tab（只读展示 + 编辑态 + 即时预览） | 1.5d | 后端 API | 只读态：左右分栏展示纳入条件(AND)和排除条件(OR)，每条条件含字段/运算符/值；编辑态：动态增删条件行（el-select + el-input），保存/取消按钮；即时数据预览区（预计匹配人数/条件数/数据完整度）；保存为模板功能 |
| F9 | 成员管理 Tab（成员表格 + 搜索筛选） | 1d | 后端 API | 3 个成员统计卡片（总成员数/已激活/待激活）；搜索框（姓名/部门/邮箱）+ 角色筛选下拉；成员表格（列：成员头像+姓名+部门/角色tag/邮箱/电话/状态/加入时间/最近活跃/操作）；操作列：角色变更按钮、移除按钮 |
| F10 | 快速创建队列弹窗 | 0.5d | 后端 API | 表单：队列名称(必填)、研究类型(必填)、目标样本量、队列描述；底部"切换到完整向导"链接；创建空队列按钮 |
| F11 | 完整向导创建队列（4步流程） | 1.5d | 后端 API | Step 1 基本信息（名称/类型/分期/样本量/起止时间/描述）；Step 2 数据来源（从数据集导入/从现有队列复制/创建空队列，数据集导入显示预计匹配人数）；Step 3 纳排条件（动态增删纳入/排除条件，支持跳过/从模板加载）；Step 4 伦理配置（IRB编号/批准日期/批件上传/知情同意开关）；步骤条 + 上一步/下一步/完成创建 |
| F12 | 锁定队列弹窗 + 确认逻辑 | 0.5d | 后端 API | 锁定确认弹窗（图标+说明文字：生成基线快照、不可修改、可撤销）；确认锁定后状态变更 |
| F13 | 成员相关弹窗（邀请/角色变更/权限矩阵） | 1d | 后端 API | 邀请成员弹窗（姓名/邮箱/角色选择，发送邀请）；变更角色弹窗（当前角色展示+新角色选择）；权限矩阵弹窗（8 个角色 × 8 个权限的表格，✓/✗ 标识） |
| F14 | 活动日志 Tab | 0.5d | 后端 API | 时间线组件，每条日志含类型图标（配置/入组/随访/数据/成员/锁定）、用户、操作描述、时间 |
| F15 | 路由/视图切换 + 联调测试 | 0.5d | F1-F14 | 队列列表页 ↔ 详情页路由切换、人群管理页面跳转、接口联调、边界case处理、响应式适配 |

**前端技术栈**：Vue 2 + Element UI + Phosphor Icons + UnoCSS

---

## 后端研发计划（预计 12 人天）

| 序号 | 任务 | 预估工时 | 依赖 | 说明 |
|------|------|---------|------|------|
| B1 | 数据库表设计（队列+成员+纳排+日志） | 1.5d | - | 建表：`cohorts`（id, name, study_type, phase, target_count, status, description, owner_id, irb_no, irb_date, consent_required, created_at, updated_at, locked_at, archived_at）；`cohort_members`（id, cohort_id, user_id, role, status, invited_at, joined_at）；`cohort_criteria`（id, cohort_id, type[inclusion/exclusion], conditions_json）；`cohort_activity_logs`（id, cohort_id, user_id, action, action_type, created_at）；`cohort_patients`（id, cohort_id, patient_id, status, enroll_time, group_id）；索引优化 |
| B2 | 队列 CRUD 接口 | 1d | B1 | 创建队列（快速/向导两种模式）、查询队列列表（支持状态/类型/关键词筛选+分页）、查询队列详情、更新队列设置、归档队列 |
| B3 | 队列统计聚合接口 | 0.5d | B1 | 队列列表页统计卡片（全部队列数/开放入组数/已锁定数/总入组人数），按用户权限过滤 |
| B4 | 纳排条件管理接口 | 1.5d | B1 | 保存纳排条件（支持纳入AND/排除OR规则引擎，条件字段：年龄/性别/诊断/分期/ECOG/基因突变等）、查询纳排条件、纳排条件即时预览（基于当前条件实时计算匹配患者数，需查询性能优化） |
| B5 | 纳排条件自动筛查服务 | 1.5d | B4 | 定时任务（每日凌晨），遍历开放状态队列，执行纳排条件匹配，新增符合条件患者到待审核列表，发送通知给协调员；支持手动触发重新筛查 |
| B6 | 人群管理接口（入组+状态流转） | 1.5d | B1, B5 | 待审核患者列表、批量审核（入组/排除，记录排除原因）、手动添加患者、人群状态流转（待审核→已入组→活跃随访→已完成/已脱落/终点事件）、患者分组管理（无限层级嵌套） |
| B7 | 数据锁定服务 | 1.5d | B1, B6 | 锁定操作（原子化，生成基线数据快照，快照数据永久不可修改）、锁定后状态管理（纳排条件不可修改、基线字段冻结）、解锁操作（记录审计日志）、多时点锁定支持 |
| B8 | 成员管理接口 | 1d | B1 | 邀请成员（发送邮件通知）、成员列表查询（支持搜索/角色筛选）、角色变更、移除成员、成员统计（总数/已激活/待激活） |
| B9 | 权限控制中间件 | 1d | B8 | 队列内角色权限校验（PI/Co-PI/CRC/DM/STAT/RA/观察员/独立审核人），8 项权限（查看/编辑/入组/随访/导出/管理成员/锁定/归档）；全局角色 + 队列内角色双层解耦 |
| B10 | 活动日志接口 | 0.5d | B1 | 查询队列活动日志（按时间倒序），日志类型：配置变更/入组操作/随访记录/数据操作/成员变更/锁定操作 |
| B11 | 数据来源接口（数据集导入+队列复制） | 1d | B1 | 从动态数据集导入（根据纳排条件预估匹配人数）、从现有队列复制患者列表、手动导入患者ID列表 |
| B12 | 通知服务 + 导出接口 | 0.5d | B5, B7 | 筛查完成通知（邮件/站内信）、锁定完成通知、基础数据导出（SPSS/R/Excel格式）、导出审计留痕 |

**后端技术栈**：Node.js（Express/Koa）或 Java Spring Boot + MySQL/PostgreSQL + Redis（权限缓存/统计缓存） + 定时任务（Cron/Celery）

---

## 里程碑排期

| 阶段 | 时间 | 产出 |
|------|------|------|
| **P0：基础架构** | 第1周 | 后端完成 B1-B3（数据库建表 + 队列CRUD + 统计聚合），前端完成 F1-F5（列表页骨架 + 筛选 + 卡片 + 详情页骨架 + Tab导航） |
| **P1：核心功能** | 第2周 | 后端完成 B4-B6（纳排条件 + 自动筛查 + 人群管理），前端完成 F6-F8（概览Tab + 人群管理Tab + 纳排条件Tab） |
| **P2：创建与成员** | 第3周 | 后端完成 B8-B9（成员管理 + 权限控制），前端完成 F9-F13（成员管理Tab + 创建弹窗 + 向导 + 锁定 + 成员弹窗） |
| **P3：收尾** | 第4周 | 后端完成 B10-B12（活动日志 + 数据来源 + 通知导出），前端完成 F14-F15（活动日志 + 路由联调 + 测试），Bug 修复 + 验收 |

---

## 数据库变更

### 新建 cohorts 表

```sql
CREATE TABLE cohorts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(256) NOT NULL COMMENT '队列名称',
    study_type ENUM('observational', 'experimental', 'registry') NOT NULL COMMENT '研究类型',
    phase ENUM('exploratory', 'pilot', 'formal') DEFAULT NULL COMMENT '研究分期',
    target_count INT DEFAULT 100 COMMENT '目标样本量',
    status ENUM('draft', 'open', 'locked', 'followup', 'closed', 'archived') DEFAULT 'draft' COMMENT '状态',
    description TEXT COMMENT '队列描述',
    owner_id INT NOT NULL COMMENT '负责人用户ID',
    irb_no VARCHAR(64) DEFAULT NULL COMMENT '伦理批件号',
    irb_date DATE DEFAULT NULL COMMENT '批准日期',
    irb_file_url VARCHAR(512) DEFAULT NULL COMMENT '批件文件URL',
    consent_required TINYINT(1) DEFAULT 1 COMMENT '是否需要知情同意',
    start_date DATE DEFAULT NULL COMMENT '计划开始日期',
    end_date DATE DEFAULT NULL COMMENT '计划结束日期',
    locked_at DATETIME DEFAULT NULL COMMENT '锁定时间',
    locked_by INT DEFAULT NULL COMMENT '锁定操作人',
    archived_at DATETIME DEFAULT NULL COMMENT '归档时间',
    created_by INT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_owner_id (owner_id),
    INDEX idx_created_by (created_by)
) COMMENT='科研队列表';
```

### 新建 cohort_members 表

```sql
CREATE TABLE cohort_members (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cohort_id BIGINT NOT NULL,
    user_id INT NOT NULL,
    role ENUM('PI', 'Co_PI', 'CRC', 'DM', 'STAT', 'RA', 'observer', 'reviewer') NOT NULL COMMENT '队列角色',
    status ENUM('pending', 'active') DEFAULT 'pending' COMMENT '成员状态',
    invited_by INT DEFAULT NULL COMMENT '邀请人',
    invited_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    joined_at DATETIME DEFAULT NULL,
    UNIQUE KEY uk_cohort_user (cohort_id, user_id),
    INDEX idx_user_id (user_id)
) COMMENT='队列成员表';
```

### 新建 cohort_criteria 表

```sql
CREATE TABLE cohort_criteria (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cohort_id BIGINT NOT NULL,
    criteria_type ENUM('inclusion', 'exclusion') NOT NULL COMMENT '条件类型',
    field VARCHAR(64) NOT NULL COMMENT '筛选字段',
    operator VARCHAR(16) NOT NULL COMMENT '运算符(>=, <=, =, contains, notContains)',
    value VARCHAR(256) NOT NULL COMMENT '条件值',
    sort_order INT DEFAULT 0 COMMENT '排序',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_cohort_id (cohort_id)
) COMMENT='纳排条件表';
```

### 新建 cohort_patients 表

```sql
CREATE TABLE cohort_patients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cohort_id BIGINT NOT NULL,
    patient_id BIGINT NOT NULL,
    status ENUM('pending', 'enrolled', 'followup', 'completed', 'dropped', 'endpoint', 'screen_failed') DEFAULT 'pending' COMMENT '人群状态',
    exclude_reason VARCHAR(256) DEFAULT NULL COMMENT '排除原因',
    drop_reason VARCHAR(256) DEFAULT NULL COMMENT '脱落原因',
    drop_time DATETIME DEFAULT NULL COMMENT '脱落时间',
    group_id BIGINT DEFAULT NULL COMMENT '分组ID',
    enrolled_by INT DEFAULT NULL COMMENT '入组审核人',
    enrolled_at DATETIME DEFAULT NULL COMMENT '入组时间',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_cohort_patient (cohort_id, patient_id),
    INDEX idx_status (status),
    INDEX idx_group_id (group_id)
) COMMENT='队列患者表';
```

### 新建 cohort_groups 表

```sql
CREATE TABLE cohort_groups (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cohort_id BIGINT NOT NULL,
    parent_id BIGINT DEFAULT NULL COMMENT '父分组ID（支持无限层级嵌套）',
    name VARCHAR(128) NOT NULL COMMENT '分组名称',
    description VARCHAR(512) DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_cohort_id (cohort_id),
    INDEX idx_parent_id (parent_id)
) COMMENT='队列表分组表';
```

### 新建 cohort_activity_logs 表

```sql
CREATE TABLE cohort_activity_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cohort_id BIGINT NOT NULL,
    user_id INT NOT NULL,
    user_name VARCHAR(64) DEFAULT NULL,
    action TEXT NOT NULL COMMENT '操作描述',
    action_type ENUM('config', 'enroll', 'followup', 'data', 'member', 'lock') NOT NULL COMMENT '操作类型',
    target_type VARCHAR(64) DEFAULT NULL COMMENT '操作对象类型',
    target_id BIGINT DEFAULT NULL COMMENT '操作对象ID',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_cohort_id (cohort_id),
    INDEX idx_created_at (created_at)
) COMMENT='队列活动日志表';
```

### 新建 cohort_snapshots 表（锁定快照）

```sql
CREATE TABLE cohort_snapshots (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cohort_id BIGINT NOT NULL,
    locked_by INT NOT NULL COMMENT '锁定操作人',
    locked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    snapshot_data JSON NOT NULL COMMENT '基线数据快照（患者列表+纳排条件+统计摘要）',
    is_active TINYINT(1) DEFAULT 1 COMMENT '是否为当前生效快照',
    INDEX idx_cohort_id (cohort_id)
) COMMENT='队列锁定快照表';
```

### 新建 cohort_criteria_templates 表（纳排条件模板）

```sql
CREATE TABLE cohort_criteria_templates (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(128) NOT NULL COMMENT '模板名称',
    description VARCHAR(512) DEFAULT NULL,
    criteria_json JSON NOT NULL COMMENT '纳排条件JSON',
    created_by INT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created_by (created_by)
) COMMENT='纳排条件模板表';
```

---

## 风险点

| 风险 | 影响 | 缓解措施 |
|------|------|---------|
| 纳排条件即时预览查询慢 | 编辑体验差 | 条件变更防抖（300ms延迟）、结果缓存（Redis）、大表预聚合 |
| 数据锁定操作非原子化 | 数据不一致 | 数据库事务包裹 + 行级锁，锁定失败自动回滚 |
| 万人规模队列统计响应慢 | 用户等待 | Redis 缓存统计结果，定时刷新；慢查询走异步任务 |
| 纳排条件自动筛查每日全量扫描 | 服务器负载高 | 增量筛查（仅新增数据触发）、分批执行、错峰调度 |
| 队列成员权限模型复杂 | 权限遗漏/越权 | 中间件统一拦截 + 单元测试覆盖所有角色×权限组合 |
| 伦理配置未完成即入组 | 合规风险 | 未完成伦理配置的队列入组时强制提示警告，但不阻断操作（遵循"不打断工作流"原则） |
| 基线快照 JSON 数据量大 | 存储和查询性能 | 快照数据压缩存储、历史快照冷热分离、S3/OSS归档 |