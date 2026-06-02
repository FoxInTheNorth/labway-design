/**
 * LRIS 首页模拟数据
 * 用于开发和测试
 */

// 轮播图数据
const CAROUSEL_DATA = [
  {
    id: 1,
    title: "欢迎使用 LRIS 科研实验管理系统",
    description:
      "LRIS 是一款专为科研人员设计的实验管理系统，帮助您高效管理项目、仪器、物料和动物实验。",
    image: "",
    link: "#",
    color: "linear-gradient(135deg, #c5285c, #e84670)",
    icon: "ph ph-dna",
    sortOrder: 1,
    enabled: true,
  },
  {
    id: 2,
    title: "仪器预约 - 智能管理",
    description:
      "在线预约实验室仪器，实时查看仪器状态，提高设备使用效率。",
    image: "",
    link: "#",
    color: "linear-gradient(135deg, #3e3a39, #3d4a5b)",
    icon: "ph ph-microscope",
    sortOrder: 2,
    enabled: true,
  },
  {
    id: 3,
    title: "项目管理 - 全程跟踪",
    description: "从立项到结题，全程跟踪项目进度，实时掌握项目状态。",
    image: "",
    link: "#",
    color: "linear-gradient(135deg, #409eff, #66b1ff)",
    icon: "ph ph-flask",
    sortOrder: 3,
    enabled: true,
  },
  {
    id: 4,
    title: "动物实验 - 规范管理",
    description:
      "规范动物实验流程，保障实验动物福利，确保实验数据可靠。",
    image: "",
    link: "#",
    color: "linear-gradient(135deg, #67c23a, #85ce61)",
    icon: "ph ph-paw-print",
    sortOrder: 4,
    enabled: true,
  },
];

// 待办事项数据
const TODO_DATA = [
  {
    id: 1,
    title: "仪器预约审批 - 扫描电镜使用申请",
    type: "approval",
    typeName: "审批",
    time: "10分钟前",
    initiator: "张研究员",
    read: false,
    createdAt: "2024-01-15T10:30:00",
  },
  {
    id: 2,
    title: "物料采购审批 - 试剂耗材申请",
    type: "approval",
    typeName: "审批",
    time: "30分钟前",
    initiator: "李助理",
    read: false,
    createdAt: "2024-01-15T10:00:00",
  },
  {
    id: 3,
    title: "动物实验伦理审查 - 小鼠实验方案",
    type: "task",
    typeName: "任务",
    time: "1小时前",
    initiator: "王主任",
    read: true,
    createdAt: "2024-01-15T09:30:00",
  },
  {
    id: 4,
    title: "实验报告提交提醒",
    type: "message",
    typeName: "消息",
    time: "2小时前",
    initiator: "系统通知",
    read: true,
    createdAt: "2024-01-15T08:30:00",
  },
  {
    id: 5,
    title: "空间预约审批 - 细胞培养室使用",
    type: "approval",
    typeName: "审批",
    time: "昨天",
    initiator: "赵博士",
    read: true,
    createdAt: "2024-01-14T16:00:00",
  },
  {
    id: 6,
    title: "设备维护提醒 - 超净工作台",
    type: "message",
    typeName: "消息",
    time: "昨天",
    initiator: "设备科",
    read: true,
    createdAt: "2024-01-14T14:00:00",
  },
  {
    id: 7,
    title: "项目结题报告审批",
    type: "approval",
    typeName: "审批",
    time: "2天前",
    initiator: "科研处",
    read: true,
    createdAt: "2024-01-13T10:00:00",
  },
  {
    id: 8,
    title: "实验室安全培训报名",
    type: "task",
    typeName: "任务",
    time: "3天前",
    initiator: "安全办",
    read: true,
    createdAt: "2024-01-12T09:00:00",
  },
];

// 公告数据
const NOTICE_DATA = [
  {
    id: 1,
    title: "关于实验室安全培训的通知",
    category: "notice",
    categoryName: "通知",
    time: "2024-01-15",
    content: "为提高实验室安全意识，现组织全员安全培训...",
    hasAttachment: true,
    attachmentName: "安全培训手册.pdf",
    read: false,
    publishedAt: "2024-01-15T09:00:00",
  },
  {
    id: 2,
    title: "2024年度科研项目申报指南",
    category: "policy",
    categoryName: "政策",
    time: "2024-01-12",
    content: "2024年度科研项目申报工作即将启动...",
    hasAttachment: false,
    read: false,
    publishedAt: "2024-01-12T10:00:00",
  },
  {
    id: 3,
    title: "大型仪器设备使用培训安排",
    category: "training",
    categoryName: "培训",
    time: "2024-01-10",
    content: "本周将组织大型仪器设备使用培训...",
    hasAttachment: true,
    attachmentName: "培训安排表.xlsx",
    read: true,
    publishedAt: "2024-01-10T14:00:00",
  },
  {
    id: 4,
    title: "实验室安全检查结果公示",
    category: "news",
    categoryName: "新闻",
    time: "2024-01-08",
    content: "上周实验室安全检查已完成，现将结果公示...",
    hasAttachment: false,
    read: true,
    publishedAt: "2024-01-08T11:00:00",
  },
  {
    id: 5,
    title: "关于调整实验室开放时间的通知",
    category: "notice",
    categoryName: "通知",
    time: "2024-01-05",
    content: "因节假日安排，实验室开放时间调整如下...",
    hasAttachment: false,
    read: true,
    publishedAt: "2024-01-05T08:30:00",
  },
  {
    id: 6,
    title: "新入职人员培训计划",
    category: "training",
    categoryName: "培训",
    time: "2024-01-03",
    content: "新入职人员培训计划已制定，请相关人员按时参加...",
    hasAttachment: true,
    attachmentName: "培训计划.docx",
    read: true,
    publishedAt: "2024-01-03T15:00:00",
  },
  {
    id: 7,
    title: "实验室耗材采购公告",
    category: "notice",
    categoryName: "通知",
    time: "2024-01-02",
    content: "2024年第一季度实验室耗材采购工作启动...",
    hasAttachment: true,
    attachmentName: "采购清单.xlsx",
    read: true,
    publishedAt: "2024-01-02T09:00:00",
  },
  {
    id: 8,
    title: "科研诚信培训讲座",
    category: "training",
    categoryName: "培训",
    time: "2024-01-01",
    content: "为加强科研诚信建设，特邀请专家开展专题讲座...",
    hasAttachment: false,
    read: true,
    publishedAt: "2024-01-01T10:00:00",
  },
];

// 科研项目统计数据
const PROJECT_STATS = {
  initiating: 3,
  researching: 8,
  completed: 12,
  expiring: 2,
  overdue: 1,
};

// 仪器预约统计数据
const INSTRUMENT_STATS = {
  inUse: 2,
  approving: 5,
  booked: 3,
};

// 学习统计数据
const STUDY_STATS = {
  credits: 86.5,
  training: 4,
  courses: 6,
  exams: 2,
};

// 日历事件数据
const CALENDAR_EVENTS = [
  // 今天的事件
  {
    id: 1,
    title: "扫描电镜使用",
    type: "instrument",
    date: getTodayStr(),
    time: "09:00-12:00",
    location: "电镜室",
    description: "样品观察与分析",
  },
  {
    id: 2,
    title: "细胞培养室预约",
    type: "space",
    date: getTodayStr(),
    time: "14:00-17:00",
    location: "细胞培养室",
    description: "细胞传代培养",
  },
  // 明天的事件
  {
    id: 3,
    title: "项目中期汇报",
    type: "project",
    date: getTomorrowStr(),
    time: "10:00-11:00",
    location: "会议室A",
    description: "国家自然科学基金项目中期汇报",
  },
  {
    id: 4,
    title: "实验室安全培训",
    type: "training",
    date: getTomorrowStr(),
    time: "14:00-16:00",
    location: "培训室",
    description: "年度安全培训",
  },
  // 后天的事件
  {
    id: 5,
    title: "荧光显微镜使用",
    type: "instrument",
    date: getDateStr(2),
    time: "09:00-11:00",
    location: "显微镜室",
    description: "免疫荧光染色观察",
  },
  {
    id: 6,
    title: "课题组会议",
    type: "project",
    date: getDateStr(2),
    time: "15:00-16:30",
    location: "会议室B",
    description: "课题进展讨论",
  },
  // 3天后
  {
    id: 7,
    title: "项目结题截止",
    type: "project",
    date: getDateStr(3),
    time: "全天",
    location: "",
    description: "省级重点项目结题材料提交截止",
  },
  // 4天后
  {
    id: 8,
    title: "动物实验伦理审查会议",
    type: "project",
    date: getDateStr(4),
    time: "15:00-16:30",
    location: "伦理委员会会议室",
    description: "新项目伦理审查",
  },
  // 5天后
  {
    id: 9,
    title: "PCR仪使用",
    type: "instrument",
    date: getDateStr(5),
    time: "10:00-12:00",
    location: "分子生物学实验室",
    description: "基因扩增实验",
  },
  // 6天后
  {
    id: 10,
    title: "学术讲座",
    type: "training",
    date: getDateStr(6),
    time: "14:00-16:00",
    location: "学术报告厅",
    description: "前沿技术讲座",
  },
  // 一周后
  {
    id: 11,
    title: "流式细胞仪使用",
    type: "instrument",
    date: getDateStr(7),
    time: "09:00-12:00",
    location: "流式细胞室",
    description: "细胞分选实验",
  },
  // 两周前的事件（历史事件）
  {
    id: 12,
    title: "实验室安全检查",
    type: "project",
    date: getDateStr(-14),
    time: "全天",
    location: "",
    description: "季度安全检查",
  },
  {
    id: 13,
    title: "仪器使用培训",
    type: "training",
    date: getDateStr(-10),
    time: "14:00-17:00",
    location: "培训室",
    description: "新设备操作培训",
  },
  {
    id: 14,
    title: "项目立项答辩",
    type: "project",
    date: getDateStr(-7),
    time: "09:00-12:00",
    location: "评审室",
    description: "年度项目立项答辩",
  },
];

// 工具函数
function getTodayStr() {
  return formatDateStr(new Date());
}

function getTomorrowStr() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return formatDateStr(date);
}

function getDateStr(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatDateStr(date);
}

function formatDateStr(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}