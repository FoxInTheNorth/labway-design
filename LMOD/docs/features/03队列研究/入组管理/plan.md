# 人群管理模块研发计划（患者列表 + 人群分组 + 分布对比）

## 前端研发计划（预计 10 人天）

| 序号 | 任务 | 预估工时 | 依赖 | 说明 |
|------|------|---------|------|------|
| F1 | 页面骨架 + 顶部导航 + 渐变头部 | 0.5d | - | 顶部导航、面包屑（科研队列→队列名→人群管理）、渐变背景头部（队列名+入组进度+批量导入/导出按钮）、Tab 导航（患者列表/人群分组） |
| F2 | 患者列表 Tab - 统计卡片 + 筛选栏 | 0.5d | 后端 API | 6 个状态统计渐变卡片（全部/待审核/已入组/活跃随访/筛查失败/其他）；筛选栏（患者ID/姓名搜索 + 患者状态下拉 + 搜索/重置按钮） |
| F3 | 患者列表 Tab - 表格 + 批量操作 | 1d | 后端 API | el-table 表格（列：勾选框/患者ID/姓名/状态tag/性别/年龄/诊断/ECOG/入组时间/审核人/分组/操作）；批量操作栏（已选人数+批量通过+批量排除+取消选择）；分页组件 |
| F4 | 患者审核弹窗（纳排条件匹配详情） | 1d | 后端 API | 患者信息卡片（头像+姓名+ID+性别+年龄+状态）；诊断/ECOG/入组时间详情；纳排条件匹配详情（纳入条件✓/✗+实际值、排除条件✗/✓+实际值）；排除原因下拉+备注输入；通过入组/排除操作按钮 |
| F5 | 批量排除确认弹窗 | 0.25d | - | 确认弹窗（图标+说明文字：状态变更为筛查失败，不可撤销）；确认/取消按钮 |
| F6 | 人群分组 Tab - 分组树 + 分组患者列表 | 1d | 后端 API | 左侧分组树（三级嵌套：全部患者→一级分组→二级分组→三级分组，每个节点显示分组名+类型标签+患者数）；右侧分组患者表格（勾选框/患者ID/姓名/状态/分组/诊断）；移出/移入分组按钮；选中分组联动右侧列表 |
| F7 | 新增分组方式选择弹窗 | 0.25d | - | 两种方式卡片选择：自定义创建组（手动选患者）、按字段自动分组（基于字段自动分类）；下一步按钮 |
| F8 | 自定义创建组向导（2步流程） | 1d | 后端 API | Step 1：分组信息（名称必填/父级分组下拉/描述）；Step 2：添加患者（搜索框+未分组患者列表表格+勾选+已选人数统计栏）；步骤条+上一步/下一步/确认创建按钮 |
| F9 | 按字段自动分组弹窗 | 1d | 后端 API | 分组字段下拉（性别/年龄/诊断/ECOG/临床分期等）；年龄区间配置（动态增删区间：min/max/区间名称）；分组预览（将生成的分组列表+各组人数）；确认自动分组按钮 |
| F10 | 分组分布对比面板（ECharts 图表） | 2d | 后端 API | 控制栏（分析维度下拉+分组A下拉+分组B下拉+排除患者按钮+图表类型切换：饼图/直方图/分布图）；排除患者面板（患者列表+勾选排除，仅影响图表不改变分组）；左右双图表对比（chartA + chartB，ECharts 渲染）；统计摘要卡片（年龄维度时展示：均值/中位数/标准差） |
| F11 | ECharts 图表渲染逻辑（饼图/柱状图/KDE分布图） | 1d | F10 | 饼图（环形+标签+百分比）；柱状图（渐变色+顶部数值）；分布图（KDE核密度估计+面积图）；图表响应式 resize；图表销毁与重建 |
| F12 | 联调测试 + 边界case处理 | 0.5d | F1-F11 | 接口联调、空状态处理（无患者/无分组/无匹配数据）、分页联动、响应式适配、Bug 修复 |

**前端技术栈**：Vue 2 + Element UI + ECharts 5 + Phosphor Icons + UnoCSS

---

## 后端研发计划（预计 7.5 人天）

| 序号 | 任务 | 预估工时 | 依赖 | 说明 |
|------|------|---------|------|------|
| B1 | 数据库表设计（人群+分组+审核） | 1d | - | 建表：`cohort_patients`（id, cohort_id, patient_id, status, reviewer_id, enrolled_at, exclude_reason, exclude_note, group_id）；`cohort_groups`（id, cohort_id, parent_id, name, description, type[custom/auto], sort_order）；`cohort_patient_groups`（patient_id, group_id 多对多关联）；`cohort_patient_status_log`（id, patient_id, from_status, to_status, operator_id, reason, created_at）；索引优化 |
| B2 | 患者列表查询接口 | 0.5d | B1 | 按队列ID查询患者列表，支持患者ID/姓名模糊搜索、状态筛选，分页参数支持；返回状态统计聚合数据（各状态计数） |
| B3 | 单个患者审核接口 | 0.5d | B1 | 查询纳排条件匹配详情（每条纳入/排除条件的匹配结果+实际值），执行通过入组（更新状态+记录审核人+入组时间），执行排除（更新状态+记录排除原因+备注）；记录状态变更日志 |
| B4 | 批量审核接口 | 0.5d | B1 | 批量通过（接收患者ID数组，逐个更新状态为已入组），批量排除（接收患者ID数组+排除原因，逐个更新状态为筛查失败）；事务包裹保证原子性 |
| B5 | 分组管理接口（CRUD + 移入移出） | 1d | B1 | 创建分组（支持指定父级分组，支持无限层级嵌套）、查询分组树（返回完整层级结构+各分组患者数）、更新分组信息、删除分组（子分组一并处理）、患者移入分组、患者移出分组、分组患者列表查询 |
| B6 | 自动分组接口 | 1d | B1, B2 | 接收分组字段（性别/年龄/诊断/ECOG等）+ 年龄区间配置（如适用），服务端计算各分组患者数返回预览；确认后批量创建分组节点+批量更新患者分组关联；支持分类型字段自动枚举值分组 |
| B7 | 分组分布统计接口 | 1.5d | B1 | 接收分组A/B ID + 分析维度（年龄/性别/诊断/ECOG/状态等）+ 排除患者ID数组（可选），返回两个分组的分布数据（各维度值→计数映射）；返回统计摘要（年龄维度时：均值/中位数/标准差）；支持多种图表类型的数据格式 |
| B8 | 患者导入/导出接口 | 0.5d | B1 | 批量导入（支持 Excel 文件上传+解析+入库+纳排条件自动匹配），患者列表导出（按筛选条件导出 Excel） |

**后端技术栈**：Node.js（Express/Koa）或 Java Spring Boot + MySQL/PostgreSQL + Redis（统计缓存）

---

## 里程碑排期

| 阶段 | 时间 | 产出 |
|------|------|------|
| **P0：基础架构** | 第1周 | 后端完成 B1-B2（数据库建表 + 患者列表查询），前端完成 F1-F3（页面骨架 + 统计卡片 + 患者表格 + 批量操作） |
| **P1：审核与分组** | 第2周 | 后端完成 B3-B5（单个审核 + 批量审核 + 分组管理），前端完成 F4-F8（审核弹窗 + 批量排除 + 分组树 + 新增分组向导） |
| **P2：高级功能** | 第3周 | 后端完成 B6-B7（自动分组 + 分布统计），前端完成 F9-F11（自动分组 + 分布对比面板 + ECharts 图表渲染） |
| **P3：收尾** | 第3.5周 | 后端完成 B8（导入导出），前端完成 F12（联调测试 + 边界case），Bug 修复 + 验收 |

---

## 数据库变更

### 新建 cohort_patient_groups 表（多对多关联）

```sql
CREATE TABLE cohort_patient_groups (
    patient_id BIGINT NOT NULL,
    group_id BIGINT NOT NULL,
    assigned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (patient_id, group_id),
    INDEX idx_group_id (group_id)
) COMMENT='患者-分组关联表';
```

### 新建 cohort_patient_status_log 表（状态变更日志）

```sql
CREATE TABLE cohort_patient_status_log (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cohort_id BIGINT NOT NULL,
    patient_id BIGINT NOT NULL,
    from_status VARCHAR(32) DEFAULT NULL COMMENT '变更前状态',
    to_status VARCHAR(32) NOT NULL COMMENT '变更后状态',
    operator_id INT NOT NULL COMMENT '操作人ID',
    operator_name VARCHAR(64) DEFAULT NULL,
    reason VARCHAR(256) DEFAULT NULL COMMENT '变更原因',
    note TEXT DEFAULT NULL COMMENT '备注',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_cohort_patient (cohort_id, patient_id),
    INDEX idx_created_at (created_at)
) COMMENT='患者状态变更日志表';
```

> 注：`cohort_patients` 和 `cohort_groups` 表结构已在队列管理模块 plan.md 中定义，此处复用。

---

## 风险点

| 风响 | 影响 | 缓解措施 |
|------|------|---------|
| 大队列患者列表查询慢 | 分页加载卡顿 | 状态统计使用 Redis 缓存 + 异步刷新；患者列表走索引分页 |
| 分组树层级过深（>5层） | 递归查询性能差 | 限制最大层级（建议4层），使用闭包表或路径枚举优化递归查询 |
| 自动分组计算量大 | 接口超时 | 分类型字段预计算枚举值；年龄区间分组走 SQL 聚合而非内存遍历 |
| 分布对比 ECharts 大数据量渲染卡顿 | 图表交互卡顿 | KDE 采样点限制（50点）；柱状图类别数上限（20）；数据量超阈值时使用 Canvas 渲染器 |
| 批量操作并发冲突 | 数据不一致 | 批量审核使用数据库事务 + 乐观锁（version 字段） |
| 排除患者仅影响图表展示 | 用户误解 | UI 明确提示"仅影响图表展示，不改变分组状态"；排除面板独立于分组操作 |