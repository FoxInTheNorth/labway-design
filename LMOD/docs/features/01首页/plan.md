# 首页研发计划（科研看板 + 我的工作台）

## 前端研发计划（预计 5 人天）

| 序号 | 任务 | 预估工时 | 依赖 | 说明 |
|------|------|---------|------|------|
| F1 | 顶部导航 + Tab 页签 | 0.5d | - | 复用 cohort_v3 导航组件，增加 Tab 切换逻辑 |
| F2 | Hero Banner 区域 | 0.5d | - | 背景图 + 深色叠加 + KPI 数字，支持数据驱动 |
| F3 | 操作栏（数据集选择器 + 搜索） | 0.5d | 后端 API | 全局数据集过滤，联动全页数据刷新 |
| F4 | 快捷操作卡片 | 0.25d | - | 纯前端，绑定路由跳转 |
| F5 | 病例部位分布（人体图 + 柱状图联动） | 1d | 后端 API | ECharts 柱状图 + 图片悬停高亮 + 部位坐标映射 |
| F6 | 组学分布环形图 | 0.5d | 后端 API | ECharts donut，中心总样本数 |
| F7 | 平台动态时间线 | 0.25d | 后端 API | 复用 activity-log 组件 |
| F8 | WHO 树形图 + 行内分栏统计 | 1d | 后端 API | ECharts tree + flex 分栏布局 + transition 动画 + 3个迷你图表 |
| F9 | 工具箱 | 0.25d | - | 纯前端 |
| F10 | 我的工作台 Tab（待办 + 队列 + 私有数据集 + 质量） | 0.75d | 后端 API | 私有数据集发布功能需调用后端 |
| F11 | 响应式适配 + 联调测试 | 0.5d | F1-F10 | 断点适配、接口联调、交互调试 |

**前端技术栈**：Vue 2 + Element UI + ECharts 5 + Phosphor Icons + UnoCSS

---

## 后端研发计划（预计 7 人天）

| 序号 | 任务 | 预估工时 | 依赖 | 说明 |
|------|------|---------|------|------|
| B1 | 数据集可见性模型 | 1d | - | 数据集表增加 visibility(public/private)、published_from 字段；发布操作逻辑 |
| B2 | 平台级 KPI 聚合接口 | 0.5d | B1 | 按 dataset_id 过滤统计（排除 private 数据集） |
| B3 | 病例部位分布接口 | 0.5d | B1 | 按 dataset_id 分组统计 body_part 字段 |
| B4 | 组学分布接口 | 0.5d | B1 | 按 omics_type 分组统计 |
| B5 | WHO 分类树接口 | 1d | B1 | 构建 WHO 肿瘤分类层级树（三级：大类→癌种→亚型），返回节点总数 |
| B6 | WHO 节点详情统计接口 | 1d | B5 | 给定 tumor_type，聚合性别/年龄/分期/生存率统计 |
| B7 | 平台动态日志接口 | 0.5d | - | 查询操作日志表，按时间倒序，支持分页 |
| B8 | 个人待办接口 | 0.5d | - | 聚合入组审核、随访提醒、权限审批待办数 |
| B9 | 我参与的队列接口 | 0.5d | - | 基于队列成员表，返回用户参与的队列 + 角色 + 状态 |
| B10 | 私有数据集接口 + 发布接口 | 1d | B1 | 查询私有数据集列表；发布操作（visibility → public，记录发布时间，不可撤回） |
| B11 | 数据质量指标接口 | 0.5d | B1 | 计算数据完整率、覆盖率等指标 |
| B12 | 全局搜索接口 + 数据集接口 | 0.5d | - | 搜索支持姓名/病案号模糊匹配；数据集 CRUD |

**后端技术栈**：Node.js（Express/Koa）或 Java Spring Boot + MySQL/PostgreSQL + Redis（缓存聚合数据）

---

## 里程碑排期

| 阶段 | 时间 | 产出 |
|------|------|------|
| **P0：接口联调** | 第1周 | 后端完成 B1-B4、B8-B12，前端完成 F1-F6 |
| **P1：核心交互** | 第2周 | 后端完成 B5-B7，前端完成 F7-F10 |
| **P2：收尾** | 第3周 | F11 响应式适配 + 联调 + Bug 修复 + 验收 |

---

## 数据库变更

### datasets 表新增字段

```sql
ALTER TABLE datasets ADD COLUMN visibility ENUM('public', 'private') DEFAULT 'public';
ALTER TABLE datasets ADD COLUMN published_from INT DEFAULT NULL COMMENT '从私有数据集ID发布而来';
ALTER TABLE datasets ADD COLUMN published_at DATETIME DEFAULT NULL COMMENT '发布时间';
```

### 新增 activity_log 表（如尚未存在）

```sql
CREATE TABLE activity_log (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    user_name VARCHAR(64),
    action TEXT NOT NULL,
    action_type ENUM('config', 'enroll', 'followup', 'data', 'member') NOT NULL,
    target_type VARCHAR(64),
    target_id INT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 风险点

| 风险 | 影响 | 缓解措施 |
|------|------|---------|
| WHO 分类树数据量大 | 接口响应慢 | Redis 缓存，定时刷新（每日凌晨） |
| WHO 节点详情统计涉及多表联查 | 查询慢 | 物化视图或预聚合表 |
| 私有数据集发布误操作 | 数据泄露 | 二次确认 + 操作日志 + 冷静期（24h内可撤回） |
| ECharts 大数据量树形图渲染卡顿 | 用户体验差 | 虚拟滚动或限制层级展开 |