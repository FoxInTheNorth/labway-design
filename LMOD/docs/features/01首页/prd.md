# PRD：首页（科研看板 + 我的工作台）

## 1. 产品概述

### 1.1 页面定位
首页是 Labway LMOD 多组学数据管理平台的入口页面，承载两大定位：
- **科研看板（平台级）**：展示全平台数据概览，面向院领导汇报、新用户认知、对外合作展示
- **我的工作台（个人级）**：个人待办、参与的队列、私有数据集、数据质量，支持日常科研工作入口

### 1.2 设计原则
- 平台级数据与个人数据分离，避免混淆
- 数据集维度的全局过滤（顶部下拉选择器影响全页数据）
- 操作路径缩短：核心操作一步可达
- 专业但不冰冷：Hero Banner背景图、人体结构图等体现医学基因组学特色
- 多模态检索：关键词、基因位点、自然语言三种检索模式一键切换
- 滚动感知：Hero Banner随滚动自动压缩，突出下方内容

---

## 2. 功能模块

### 2.1 全局组件

| 组件 | 功能 | 说明 |
|------|------|------|
| **顶部导航栏** | 平台级页面切换 | 科研看板、数据集管理、科研队列、系统配置 |
| **通知铃铛** | 系统通知入口 | 红点提示未读数量 |
| **用户头像下拉** | 个人菜单 | 个人设置、我的工作台、退出登录 |
| **Tab 页签** | 页面内视图切换 | "科研看板" ↔ "我的工作台"，工作台 Tab 显示待办数量 badge |

### 2.2 科研看板 Tab

#### 2.2.1 Hero Banner
- 背景图 `herobanner背景图.png` + 深色半透明叠加层
- 左对齐布局，与下方内容区对齐（`max-width: 1200px`）
- 展示：平台名称（"多组学数据管理平台"）、slogan
- **6个平台级 KPI 指标**：病例数、样本数、科研队列数、覆盖病种、数据总量、数据完整率，左对齐排列
- 所有数据为机构级汇总，不掺杂个人化信息
- **滚动压缩动画**：页面向下滚动超过60px时Banner自动压缩（min-height从180px→100px），标题缩小、slogan隐藏、KPI数字缩小；滚回顶部恢复。过渡完成后自动resize所有ECharts图表

#### 2.2.2 多模态数据检索（替代原操作栏）
- 三种检索模式通过Tab切换，共享数据集选择器：
  - **关键词检索**：单行输入框，支持患者姓名/病案号/诊断关键词，输入框下方展示最近搜索记录
  - **基因位点检索**：结构化表单，基因名下拉（支持34个常用基因autocomplete）+ 变异位点输入 + 最低频次阈值，常用基因标签快速选择
  - **智能问答**：多行文本框，用户用自然语言描述数据查询问题，AI理解语义并返回回答+关联数据，展示置信度和相关问题推荐
- 搜索结果差异化展示：
  - 关键词 → 患者列表表格（Element UI Table）
  - 基因位点 → 统计卡片（携带病例数、占比、性别分布）+ 年龄/性别图表 + 匹配病例列表
  - 智能问答 → AI回答气泡（Markdown渲染）+ 置信度标签 + 相关问题推荐
- 所有结果支持导出（CSV/报告）
- 搜索加载动画（spinner）

#### 2.2.3 快捷操作（4个卡片）
| 操作 | 图标 | 跳转 |
|------|------|------|
| 导入数据 | ph-upload-simple | 文件上传页 |
| 新建队列 | ph-plus-circle | 科研队列创建页 |
| 数据探索 | ph-magnifying-glass | 数据集详情/筛选页 |
| 统计分析 | ph-chart-line-up | 统计分析页 |

#### 2.2.4 病例部位分布（图表区）
- **左侧**：人体结构示意图（`人体图.png`），悬停柱状图时对应部位显示红色脉冲高亮 + 部位名称标签
- **右侧**：ECharts 水平柱状图，展示各解剖部位的病例数量
- **交互**：柱状图 mouseover ↔ 人体图高亮联动
- 支持10个部位：甲状腺、肺、乳腺、胃、肝、胰腺、结直肠、卵巢、前列腺、膀胱

#### 2.2.5 病例组学分布
- ECharts 环形图（donut chart），中心显示总样本数
- 展示基因组、转录组、蛋白组、表观组的样本分布比例
- 容器设置 `min-width: 0; overflow: hidden;` 防止溢出

#### 2.2.6 平台动态（右侧边栏）
- 展示最近6条全平台操作日志（时间线形式）
- 操作类型：配置变更、入组审核、随访管理、数据导入、成员管理
- `position: sticky; top: 68px;` 跟随滚动

#### 2.2.7 WHO 病例分布（行内分栏交互）
- **默认状态**：ECharts 树形图占 100% 宽度，展示 WHO 肿瘤分类层级（全部肿瘤 → 癌种 → 亚型）
- **点击节点后**：树形图压缩到 58%，右侧 42% 滑入统计概览面板（CSS transition 动画）
- **统计面板内容**：
  - 肿瘤名称 + 总病例数
  - 性别分布（饼图）
  - 年龄分布（柱状图）
  - 临床分期（柱状图）
  - 生存率（1年/3年/5年，进度条）
- **关闭按钮**：右上角"关闭统计"恢复全宽
- 已为肺癌、乳腺癌、消化系统肿瘤配置了真实模拟数据

#### 2.2.8 工具箱
- 4个快捷入口：操作手册、数据字典、API文档、系统公告

### 2.3 我的工作台 Tab

#### 2.3.1 个人欢迎 Banner
- 显示"欢迎回来，{用户名}"
- 显示所在部门 + 用户角色（PI/Co-PI/研究员等）

#### 2.3.2 我的待办
- 入组审核（红色标记，紧急）
- 随访提醒（橙色标记，时间敏感）
- 权限审批（蓝色标记）
- 每项显示：标题、摘要描述、数量

#### 2.3.3 我参与的队列
- 展示用户参与的所有队列，每行包含：
  - 状态标签（入组中/随访中/已锁定）
  - 队列名称
  - 用户在该队列的角色
  - 当前入组人数

#### 2.3.4 私有数据集
- 展示用户私有的数据集列表
- 每行包含：名称、患者数、创建时间、状态
- **"发布到基础库"按钮**：将私有数据集发布为公开数据集（不可撤回）
- 用于解决"论文发表前保密、发表后汇入基础数据库"的需求

#### 2.3.5 数据质量
- 展示用户负责数据的质量指标：基因组覆盖率、转录组完整率、蛋白组匹配率、临床数据完整度
- 每项用进度条可视化

---

## 3. 数据接口需求

### 3.1 科研看板接口

| 接口 | 方法 | 说明 | 请求参数 | 响应字段 |
|------|------|------|---------|---------|
| `/api/dashboard/overview` | GET | 获取平台级KPI | dataset_id? | { patients, samples, cohorts, diseases, filesSize, completeness } |
| `/api/dashboard/body-part-distribution` | GET | 病例部位分布 | dataset_id? | { categories: [{name, value}] } |
| `/api/dashboard/omics-distribution` | GET | 组学分布 | dataset_id? | [{ name, value }] |
| `/api/dashboard/who-tree` | GET | WHO分类树 | dataset_id? | { name, children: [{ name, value, children }] } |
| `/api/dashboard/who-detail` | GET | WHO节点统计详情 | tumor_type, dataset_id? | { total, gender, ageGroups, stages, survival } |
| `/api/dashboard/activity-log` | GET | 平台动态 | limit? | [{ user, action, time, type }] |

### 3.2 搜索接口（v6新增）

| 接口 | 方法 | 说明 | 请求参数 | 响应字段 |
|------|------|------|---------|---------|
| `/api/search/keyword` | GET | 关键词检索 | query, dataset_id? | [{ id, name, gender, age, diagnosis, dataset }] |
| `/api/search/gene-locus` | GET | 基因位点检索 | gene, variant?, freq_threshold?, dataset_id? | { totalCases, prevalence, cases[], genderDist[], ageDistribution[] } |
| `/api/search/gene-autocomplete` | GET | 基因名自动补全 | q | string[] |
| `/api/search/natural-language` | POST | 自然语言检索 | { question, dataset_id? } | { answer, confidence, data, relatedQueries[] } |
| `/api/search/suggestions` | GET | 搜索推荐 | user_id? | { popularGenes, recentSearches, hotQuestions } |

### 3.3 我的工作台接口

| 接口 | 方法 | 说明 | 请求参数 | 响应字段 |
|------|------|------|---------|---------|
| `/api/personal/todos` | GET | 我的待办 | user_id | [{ title, sub, count, color, priority }] |
| `/api/personal/cohorts` | GET | 我参与的队列 | user_id | [{ name, role, status, statusText, count }] |
| `/api/personal/private-datasets` | GET | 私有数据集 | user_id | [{ id, name, patients, created, status }] |
| `/api/personal/publish-dataset` | POST | 发布私有数据集 | dataset_id | { success, message } |
| `/api/personal/quality-metrics` | GET | 数据质量指标 | user_id, dataset_id? | [{ label, value }] |

### 3.4 全局接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/datasets` | GET/POST | 数据集列表/新建 |
| `/api/notifications` | GET | 系统通知列表 |

---

## 4. 非功能性需求

| 项目 | 要求 |
|------|------|
| 首屏加载时间 | ≤ 2s（含CDN资源加载） |
| 图表渲染 | ECharts 5，支持resize自适应 |
| 私有数据集可见性 | 不计入平台级KPI，不出现在公开搜索结果中 |
| 发布不可撤回 | "发布到基础库"需二次确认弹窗 |
| 数据权限 | 基于数据集visibility字段控制（private/public） |
| 浏览器兼容 | Chrome 90+, Edge 90+, Safari 14+ |
| Banner动画 | CSS transition 0.4s ease，滚动阈值60px触发 |
| 搜索响应时间 | 关键词<200ms，基因位点<500ms，智能问答1-3s（依赖LLM） |

---

## 5. 交互流程

### 5.1 WHO 病例分布交互
```
用户点击肿瘤节点
  → JS 计算父节点名称（处理子节点点击场景）
  → 调用 /api/dashboard/who-detail?tumor_type=xxx
  → CSS: tree-pane flex→0 0 58%, detail-pane flex→0 0 42%, opacity→1
  → setTimeout(380ms) 后初始化性别/年龄/分期图表
  → 用户点击"关闭统计"
  → CSS: tree-pane flex→1, detail-pane flex→0 0 0%, opacity→0
  → setTimeout(380ms) 后 resize 树形图
```

### 5.2 人体图联动
```
用户鼠标悬停柱状图数据条
  → ECharts mouseover 事件获取部位名称
  → Vue 更新 activeBodyPart 响应式变量
  → 对应 body-highlight-dot/label 元素添加 .active class
  → CSS animation: pulseDot 脉冲动画
  → 鼠标移出 → activeBodyPart 清空
```

### 5.3 智能问答搜索流程（v6新增）
```
用户在智能问答Tab输入自然语言问题
  → 点击"发送提问"按钮
  → 展示加载动画（spinner）
  → 调用 POST /api/search/natural-language
  → 后端: NLP实体提取 → 数据库查询 → 结果聚合 → 自然语言生成
  → 返回: { answer, confidence, data, relatedQueries }
  → 前端: 渲染AI回答气泡（Markdown格式）+ 置信度标签 + 相关问题推荐
  → 用户可点击相关问题继续追问
```

### 5.4 Hero Banner 滚动压缩流程（v6新增）
```
用户向下滚动页面
  → handleScroll监听滚动事件（scroll事件）
  → scrollTop > 60px → 添加 .collapsed 类
  → CSS transition: min-height 180→100px, 标题28→20px, KPI 24→18px, slogan隐藏
  → 过渡完成后（450ms）触发所有ECharts图表resize
  → 滚回顶部 → 移除 .collapsed 类，恢复原始尺寸
```

### 5.5 私有数据集发布流程
```
用户在工作台Tab点击"发布到基础库"
  → 弹出二次确认弹窗，提示"此操作不可撤回"
  → 确认后调用 POST /api/personal/publish-dataset
  → 后端: visibility 从 private 改为 public，记录发布时间
  → 从私有数据集列表移除
  → 下次页面刷新后该数据集计入平台KPI