# 文件管理模块研发计划（文件上传 + 绑定 + VCF解析）

## 前端研发计划（预计 9 人天）

| 序号 | 任务 | 预估工时 | 依赖 | 说明 |
|------|------|---------|------|------|
| F1 | 页面骨架 + 顶部导航 + 左侧文件夹树 | 0.5d | - | 左侧 260px 文件夹树，支持展开/收起，显示患者绑定标签（含继承标识），底部容量使用条 |
| F2 | 文件列表表格 | 1d | 后端 API | 表格列：文件名(含路径+配对标识)、格式、大小、标签、来源、分类、关联患者、厂商、状态、操作；支持全选/单选、空状态展示 |
| F3 | 搜索栏（多维度筛选） | 0.5d | 后端 API | 文件名/标签/患者三维度搜索，支持重置；需对接后端模糊搜索接口 |
| F4 | 文件上传弹窗（三步流程） | 1.5d | 后端上传 API | Step1：拖拽/点击选文件，已选文件列表管理（增删、总数、总大小）；Step2：目标目录下拉选择 + 上传预览；Step3：逐文件进度条 + 总进度 + 上传队列浮动面板 |
| F5 | 拖拽上传（文件+文件夹） | 0.5d | F4 | 页面级拖拽区域 + 弹窗内拖拽区域，支持 `webkitRelativePath` 保留目录结构，支持文件夹拖拽 |
| F6 | 单文件绑定弹窗 | 0.5d | 后端 API | 关联患者(下拉选择)、文件分类(下拉)、厂商(VCF文件必填，其他隐藏)、标签(多选chip)；确定后更新文件状态 |
| F7 | 批量绑定弹窗 | 1d | 后端 API | 三维度Tab切换(患者/文件分类/厂商)，各维度搜索+选择列表，绑定预览区(文件→绑定结果)，应用到选中文件 |
| F8 | 文件夹级患者绑定（级联继承） | 1d | 后端 API | 右键菜单(绑定患者/新建子文件夹/重命名/删除)，文件夹绑定弹窗，递归继承逻辑，子节点"继承自父级"标签显示 |
| F9 | VCF 解析模块 | 1d | 后端解析 API | 解析确认弹窗(文件名+厂商信息)，解析日志弹窗(终端风格日志面板)，批量解析VCF，解析状态管理(pending→bound→parsing→parsed/error) |
| F10 | FASTQ 自动配对检测 | 0.5d | - | 上传后自动扫描文件名匹配 R1/R2 模式(支持 `_R1/_R2`、`_1/_2`、`_forward/_reverse`)，配对/未配对状态可视化(链接图标+警告标签) |
| F11 | 批量操作栏 + 文件操作 | 0.5d | 后端 API | 批量操作栏(绑定患者/分类/厂商、解析VCF、删除、取消选择)，单文件操作(预览/移动/重命名/绑定/解析/删除) |
| F12 | 回收站 + 上传记录 + 标签管理 | 0.5d | 后端 API | 回收站列表(已删除文件恢复/彻底删除)，上传记录(历史上传列表)，文件标签管理(CRUD标签) |
| F13 | 分页 + 响应式适配 + 联调测试 | 0.5d | F1-F12 | 分页组件对接，断点适配，接口联调，交互调试，边界case处理 |

**前端技术栈**：Vue 2 + Element UI + Phosphor Icons + UnoCSS

---

## 后端研发计划（预计 10 人天）

| 序号 | 任务 | 预估工时 | 依赖 | 说明 |
|------|------|---------|------|------|
| B1 | 数据库表设计（文件+文件夹+绑定关系） | 1d | - | 建表：`files`（id, name, path, format, size, source, status, folder_id, created_at, updated_at）、`folders`（id, name, parent_id, patient_id, created_by）、`file_bindings`（file_id, patient_id, category, vendor_id, tags）、`file_tags`（id, name）；索引优化 |
| B2 | 文件夹 CRUD 接口 | 0.5d | B1 | 创建文件夹、新建子文件夹、重命名、删除、文件夹树查询（返回完整层级结构 + 绑定患者信息） |
| B3 | 文件上传接口（支持文件夹结构） | 1.5d | B1 | 支持多文件分片上传/断点续传，保留 `webkitRelativePath` 目录结构，文件元数据自动提取（格式/大小），上传目标目录指定，存储配额校验 |
| B4 | 文件列表查询接口 | 0.5d | B1 | 按文件夹ID查询文件列表，支持文件名/标签/患者多维度模糊搜索，分页参数支持（page, pageSize, sort） |
| B5 | 文件绑定接口（单文件+批量） | 1d | B1 | 单文件绑定（更新患者/分类/厂商/标签），批量绑定（接收文件ID数组 + 绑定维度数据），文件状态流转（pending→bound） |
| B6 | 文件夹级患者绑定接口（级联继承） | 1d | B2 | 绑定患者到文件夹，递归更新所有子文件夹（标记 inheritedPatient），子文件夹内所有文件自动更新患者绑定，支持继承覆盖 |
| B7 | FASTQ 配对检测接口 | 0.5d | B3 | 上传后自动扫描文件名匹配 R1/R2 正则规则，建立配对关系映射（pair_id 字段），支持同目录配对，返回配对结果 |
| B8 | VCF 解析服务（适配器模式） | 2d | B1, B5 | 厂商适配器注册（华大遗传/海普/诺禾致源等），VCF 解析触发接口（接收 file_id + vendor_id），异步解析任务队列（Celery/RabbitMQ），解析状态轮询接口，解析日志存储与查询 |
| B9 | 文件操作接口（预览/移动/重命名/删除） | 1d | B1 | 文件预览（返回预览URL/内容摘要），移动文件（更新 folder_id），重命名（校验重名），删除（软删除→回收站），批量删除 |
| B10 | 回收站 + 上传记录 + 标签管理接口 | 0.5d | B1 | 回收站列表/恢复/彻底删除，上传记录查询（按用户+时间），标签 CRUD 接口 |
| B11 | 存储容量统计接口 | 0.5d | B1 | 查询当前用户/系统总容量使用、各文件夹容量分布，配额校验逻辑 |

**后端技术栈**：Node.js（Express/Koa）或 Java Spring Boot + MySQL/PostgreSQL + Redis（解析任务队列/缓存） + MinIO/OSS（文件存储）

---

## 里程碑排期

| 阶段 | 时间 | 产出 |
|------|------|------|
| **P0：基础架构** | 第1周 | 后端完成 B1-B4（数据库建表 + 文件夹CRUD + 文件上传 + 文件列表），前端完成 F1-F3（页面骨架 + 文件夹树 + 文件列表 + 搜索） |
| **P1：核心绑定** | 第2周 | 后端完成 B5-B7（文件绑定 + 文件夹级绑定 + FASTQ配对），前端完成 F6-F8（单文件绑定 + 批量绑定 + 文件夹绑定） + F10（FASTQ配对检测） |
| **P2：上传与解析** | 第3周 | 后端完成 B8（VCF解析服务），前端完成 F4-F5（上传弹窗 + 拖拽上传） + F9（VCF解析模块） + F11（批量操作栏） |
| **P3：收尾** | 第4周 | 后端完成 B9-B11（文件操作 + 回收站 + 容量统计），前端完成 F12-F13（回收站/上传记录/标签管理 + 联调测试），Bug 修复 + 验收 |

---

## 数据库变更

### 新建 files 表

```sql
CREATE TABLE files (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(512) NOT NULL COMMENT '文件名',
    path VARCHAR(1024) NOT NULL COMMENT '完整路径（含目录）',
    format VARCHAR(32) COMMENT '文件格式（fastq.gz, vcf, bam 等）',
    size_kb DECIMAL(12,2) COMMENT '文件大小（KB）',
    source ENUM('local_upload', 'vendor_return') DEFAULT 'local_upload' COMMENT '来源',
    status ENUM('pending', 'bound', 'parsing', 'parsed', 'error') DEFAULT 'pending' COMMENT '状态',
    folder_id BIGINT NOT NULL COMMENT '所属文件夹ID',
    pair_file_id BIGINT DEFAULT NULL COMMENT '配对文件ID',
    created_by INT NOT NULL COMMENT '上传用户ID',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME DEFAULT NULL COMMENT '软删除时间（回收站）',
    INDEX idx_folder_id (folder_id),
    INDEX idx_status (status),
    INDEX idx_created_by (created_by),
    INDEX idx_deleted_at (deleted_at)
) COMMENT='文件表';
```

### 新建 folders 表

```sql
CREATE TABLE folders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(256) NOT NULL COMMENT '文件夹名称',
    parent_id BIGINT DEFAULT NULL COMMENT '父文件夹ID（NULL为根目录）',
    patient_id BIGINT DEFAULT NULL COMMENT '绑定的患者ID',
    patient_inherited TINYINT(1) DEFAULT 0 COMMENT '患者绑定是否继承自父级',
    created_by INT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME DEFAULT NULL,
    INDEX idx_parent_id (parent_id),
    INDEX idx_patient_id (patient_id)
) COMMENT='文件夹表';
```

### 新建 file_bindings 表

```sql
CREATE TABLE file_bindings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    file_id BIGINT NOT NULL,
    patient_id BIGINT DEFAULT NULL COMMENT '关联患者ID',
    category VARCHAR(64) DEFAULT NULL COMMENT '文件分类',
    vendor_id BIGINT DEFAULT NULL COMMENT '厂商ID',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_file_id (file_id),
    INDEX idx_patient_id (patient_id),
    INDEX idx_vendor_id (vendor_id)
) COMMENT='文件绑定关系表';
```

### 新建 file_tags 表

```sql
CREATE TABLE file_tags (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(64) NOT NULL UNIQUE COMMENT '标签名称',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) COMMENT='文件标签表';
```

### 新建 file_file_tags 关联表

```sql
CREATE TABLE file_file_tags (
    file_id BIGINT NOT NULL,
    tag_id BIGINT NOT NULL,
    PRIMARY KEY (file_id, tag_id),
    INDEX idx_tag_id (tag_id)
) COMMENT='文件-标签关联表';
```

### 新建 file_parse_logs 表

```sql
CREATE TABLE file_parse_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    file_id BIGINT NOT NULL,
    vendor_id BIGINT NOT NULL,
    status ENUM('parsing', 'parsed', 'error') NOT NULL,
    log_content TEXT COMMENT '解析日志内容',
    result_summary TEXT COMMENT '解析结果摘要',
    started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    finished_at DATETIME DEFAULT NULL,
    INDEX idx_file_id (file_id)
) COMMENT='VCF解析日志表';
```

---

## 风险点

| 风险 | 影响 | 缓解措施 |
|------|------|---------|
| 大文件上传（测序数据通常 GB 级） | 上传超时/中断 | 分片上传 + 断点续传 + 服务端校验 MD5 |
| VCF 解析耗时长 | 用户等待体验差 | 异步任务队列 + WebSocket/轮询推送进度 |
| 文件夹级联绑定数据量大 | 递归更新性能瓶颈 | 批量 SQL 更新 + 异步处理子节点 |
| 存储配额管理 | 超额写入 | 上传前校验 + Redis 分布式锁防并发 |
| FASTQ 跨目录配对 | 配对准确率低 | 优先同目录配对，跨目录配对需用户手动确认 |
| 文件预览格式多样 | 部分格式无法预览 | 按格式分类处理：文本类在线预览、二进制类显示摘要信息 |