/**
 * LRIS 首页主逻辑
 * 基于 Vue 2.x + ElementUI
 */

new Vue({
  el: "#app",
  data() {
    return {
      // 轮播图数据
      carouselData: [
        {
          title: "欢迎使用 LRIS 科研实验管理系统",
          description:
            "LRIS 是一款专为科研人员设计的实验管理系统，帮助您高效管理项目、仪器、物料和动物实验。",
          link: "#",
          color: "linear-gradient(135deg, #c5285c, #e84670)",
          icon: "ph ph-dna",
        },
        {
          title: "仪器预约 - 智能管理",
          description:
            "在线预约实验室仪器，实时查看仪器状态，提高设备使用效率。",
          link: "#",
          color: "linear-gradient(135deg, #3e3a39, #3d4a5b)",
          icon: "ph ph-microscope",
        },
        {
          title: "项目管理 - 全程跟踪",
          description:
            "从立项到结题，全程跟踪项目进度，实时掌握项目状态。",
          link: "#",
          color: "linear-gradient(135deg, #409eff, #66b1ff)",
          icon: "ph ph-flask",
        },
      ],

      // 待办事项
      todoActiveTab: "all",
      todoList: [
        {
          id: 1,
          title: "仪器预约审批 - 扫描电镜使用申请",
          type: "approval",
          typeName: "审批",
          time: "10分钟前",
          initiator: "张研究员",
          read: false,
        },
        {
          id: 2,
          title: "物料采购审批 - 试剂耗材申请",
          type: "approval",
          typeName: "审批",
          time: "30分钟前",
          initiator: "李助理",
          read: false,
        },
        {
          id: 3,
          title: "动物实验伦理审查 - 小鼠实验方案",
          type: "task",
          typeName: "任务",
          time: "1小时前",
          initiator: "王主任",
          read: true,
        },
        {
          id: 4,
          title: "实验报告提交提醒",
          type: "message",
          typeName: "消息",
          time: "2小时前",
          initiator: "系统通知",
          read: true,
        },
        {
          id: 5,
          title: "空间预约审批 - 细胞培养室使用",
          type: "approval",
          typeName: "审批",
          time: "昨天",
          initiator: "赵博士",
          read: true,
        },
      ],

      // 公告
      noticeList: [
        {
          id: 1,
          title: "关于实验室安全培训的通知",
          category: "notice",
          categoryName: "通知",
          time: "2024-01-15",
          hasAttachment: true,
          read: false,
        },
        {
          id: 2,
          title: "2024年度科研项目申报指南",
          category: "policy",
          categoryName: "政策",
          time: "2024-01-12",
          hasAttachment: false,
          read: false,
        },
        {
          id: 3,
          title: "大型仪器设备使用培训安排",
          category: "training",
          categoryName: "培训",
          time: "2024-01-10",
          hasAttachment: true,
          read: true,
        },
        {
          id: 4,
          title: "实验室安全检查结果公示",
          category: "news",
          categoryName: "新闻",
          time: "2024-01-08",
          hasAttachment: false,
          read: true,
        },
        {
          id: 5,
          title: "关于调整实验室开放时间的通知",
          category: "notice",
          categoryName: "通知",
          time: "2024-01-05",
          hasAttachment: false,
          read: true,
        },
        {
          id: 6,
          title: "新入职人员培训计划",
          category: "training",
          categoryName: "培训",
          time: "2024-01-03",
          hasAttachment: true,
          read: true,
        },
      ],

      // 科研项目统计
      projectStats: {
        initiating: 3,
        researching: 8,
        completed: 12,
        expiring: 2,
        overdue: 1,
      },

      // 仪器预约统计
      instrumentStats: {
        inUse: 2,
        approving: 5,
        booked: 3,
      },

      // 学习统计
      studyStats: {
        credits: 86.5,
        training: 4,
        courses: 6,
        exams: 2,
      },

      // 日历
      calendarView: "week",
      currentDate: new Date(),
      weekdays: ["日", "一", "二", "三", "四", "五", "六"],

      // 事件数据
      events: [
        {
          id: 1,
          title: "扫描电镜使用",
          type: "instrument",
          date: this.getToday(),
          time: "09:00-12:00",
        },
        {
          id: 2,
          title: "细胞培养室预约",
          type: "space",
          date: this.getToday(),
          time: "14:00-17:00",
        },
        {
          id: 3,
          title: "项目中期汇报",
          type: "project",
          date: this.getTomorrow(),
          time: "10:00-11:00",
        },
        {
          id: 4,
          title: "实验室安全培训",
          type: "training",
          date: this.getTomorrow(),
          time: "14:00-16:00",
        },
        {
          id: 5,
          title: "荧光显微镜使用",
          type: "instrument",
          date: this.getDateStr(2),
          time: "09:00-11:00",
        },
        {
          id: 6,
          title: "项目结题截止",
          type: "project",
          date: this.getDateStr(3),
          time: "全天",
        },
        {
          id: 7,
          title: "动物实验伦理审查会议",
          type: "project",
          date: this.getDateStr(4),
          time: "15:00-16:30",
        },
        {
          id: 8,
          title: "PCR仪使用",
          type: "instrument",
          date: this.getDateStr(5),
          time: "10:00-12:00",
        },
      ],
    };
  },

  computed: {
    // 待办事项总数
    todoTotal() {
      return this.todoList.length;
    },

    // 待办审批列表
    todoApprovalList() {
      return this.todoList.filter((item) => item.type === "approval");
    },

    // 待办任务列表
    todoTaskList() {
      return this.todoList.filter((item) => item.type === "task");
    },

    // 待办消息列表
    todoMessageList() {
      return this.todoList.filter((item) => item.type === "message");
    },

    // 公告未读数
    noticeUnreadCount() {
      return this.noticeList.filter((item) => !item.read).length;
    },

    // 是否显示项目空状态
    isProjectEmpty() {
      const stats = this.projectStats;
      return (
        stats.initiating === 0 &&
        stats.researching === 0 &&
        stats.completed === 0
      );
    },

    // 是否显示仪器空状态
    isInstrumentEmpty() {
      const stats = this.instrumentStats;
      return stats.inUse === 0 && stats.approving === 0 && stats.booked === 0;
    },

    // 是否显示学习空状态
    isStudyEmpty() {
      const stats = this.studyStats;
      return (
        stats.credits === 0 &&
        stats.training === 0 &&
        stats.courses === 0 &&
        stats.exams === 0
      );
    },

    // 是否显示日历空状态
    isCalendarEmpty() {
      return this.events.length === 0;
    },

    // 周视图 - 周范围
    weekRange() {
      const days = this.weekDays;
      if (days.length === 0) return "";
      const start = days[0];
      const end = days[6];
      return `${start.fullDate} - ${end.fullDate}`;
    },

    // 周视图 - 周数据
    weekDays() {
      const start = this.getWeekStart(this.currentDate);
      const days = [];
      const dayNames = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

      for (let i = 0; i < 7; i++) {
        const date = new Date(start);
        date.setDate(date.getDate() + i);
        const dateStr = this.formatDate(date);
        const today = this.formatDate(new Date());

        days.push({
          name: dayNames[i],
          date: date.getDate(),
          fullDate: dateStr,
          isToday: dateStr === today,
          events: this.getEventsForDate(dateStr),
        });
      }

      return days;
    },

    // 月视图 - 月范围
    monthRange() {
      const year = this.currentDate.getFullYear();
      const month = this.currentDate.getMonth() + 1;
      return `${year}年${month}月`;
    },

    // 月视图 - 月数据
    monthDays() {
      const year = this.currentDate.getFullYear();
      const month = this.currentDate.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const today = this.formatDate(new Date());

      // 填充上月日期
      const days = [];
      const startDay = firstDay.getDay();
      for (let i = startDay - 1; i >= 0; i--) {
        const date = new Date(year, month, -i);
        const dateStr = this.formatDate(date);
        days.push({
          date: date.getDate(),
          fullDate: dateStr,
          isToday: dateStr === today,
          isOtherMonth: true,
          events: this.getEventsForDate(dateStr),
        });
      }

      // 填充当月日期
      for (let i = 1; i <= lastDay.getDate(); i++) {
        const date = new Date(year, month, i);
        const dateStr = this.formatDate(date);
        days.push({
          date: i,
          fullDate: dateStr,
          isToday: dateStr === today,
          isOtherMonth: false,
          events: this.getEventsForDate(dateStr),
        });
      }

      // 填充下月日期
      const remaining = 42 - days.length;
      for (let i = 1; i <= remaining; i++) {
        const date = new Date(year, month + 1, i);
        const dateStr = this.formatDate(date);
        days.push({
          date: i,
          fullDate: dateStr,
          isToday: dateStr === today,
          isOtherMonth: true,
          events: this.getEventsForDate(dateStr),
        });
      }

      return days;
    },
  },

  methods: {
    // 获取今日日期字符串
    getToday() {
      return this.formatDate(new Date());
    },

    // 获取明日日期字符串
    getTomorrow() {
      const date = new Date();
      date.setDate(date.getDate() + 1);
      return this.formatDate(date);
    },

    // 获取N天后日期字符串
    getDateStr(days) {
      const date = new Date();
      date.setDate(date.getDate() + days);
      return this.formatDate(date);
    },

    // 格式化日期为 YYYY-MM-DD
    formatDate(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    },

    // 获取指定日期的事件
    getEventsForDate(dateStr) {
      return this.events.filter((event) => event.date === dateStr);
    },

    // 获取待办事项图标
    getTodoIcon(type) {
      const icons = {
        approval: "ph ph-check-circle",
        task: "ph ph-list-checks",
        message: "ph ph-chat-circle",
      };
      return icons[type] || "ph ph-notification";
    },

    // 打开链接
    openLink(link) {
      window.open(link, "_blank");
    },

    // 打开待办详情
    openTodoDetail(item) {
      item.read = true;
      console.log("打开待办详情:", item);
      // 实际项目中：window.open(`/todo/${item.id}`, '_blank')
      this.$message.info(`打开待办详情: ${item.title}`);
    },

    // 打开待办列表
    openTodoList() {
      console.log("打开待办列表");
      // 实际项目中：window.open('/todo/list', '_blank')
      this.$message.info("打开待办事项列表");
    },

    // 待办Tab切换
    handleTodoTabClick(tab) {
      console.log("切换待办分类:", tab.name);
    },

    // 打开公告详情
    openNoticeDetail(item) {
      item.read = true;
      console.log("打开公告详情:", item);
      // 实际项目中：window.open(`/notice/${item.id}`, '_blank')
      this.$message.info(`打开公告详情: ${item.title}`);
    },

    // 打开公告列表
    openNoticeList() {
      console.log("打开公告列表");
      // 实际项目中：window.open('/notice/list', '_blank')
      this.$message.info("打开公告列表");
    },

    // 打开项目列表
    openProjectList(status) {
      if (status) {
        console.log("打开项目列表:", status);
        this.$message.info(`打开项目列表 - 筛选: ${status}`);
      } else {
        console.log("打开项目列表");
        this.$message.info("打开项目列表");
      }
      // 实际项目中：window.open(`/project/list?status=${status}`, '_blank')
    },

    // 打开仪器列表
    openInstrumentList(status) {
      if (status) {
        console.log("打开仪器列表:", status);
        this.$message.info(`打开仪器预约列表 - 筛选: ${status}`);
      } else {
        console.log("打开仪器列表");
        this.$message.info("打开仪器预约列表");
      }
      // 实际项目中：window.open(`/instrument/list?status=${status}`, '_blank')
    },

    // 打开学习中心
    openStudyCenter() {
      console.log("打开学习中心");
      this.$message.info("打开学习中心");
      // 实际项目中：window.open('/study', '_blank')
    },

    // 打开学习列表
    openStudyList(type) {
      console.log("打开学习列表:", type);
      this.$message.info(`打开${type}列表`);
      // 实际项目中：window.open(`/study/${type}`, '_blank')
    },

    // 日历视图切换
    handleCalendarViewChange(view) {
      console.log("切换日历视图:", view);
    },

    // 上一周
    prevWeek() {
      const date = new Date(this.currentDate);
      date.setDate(date.getDate() - 7);
      this.currentDate = date;
    },

    // 下一周
    nextWeek() {
      const date = new Date(this.currentDate);
      date.setDate(date.getDate() + 7);
      this.currentDate = date;
    },

    // 上一月
    prevMonth() {
      const date = new Date(this.currentDate);
      date.setMonth(date.getMonth() - 1);
      this.currentDate = date;
    },

    // 下一月
    nextMonth() {
      const date = new Date(this.currentDate);
      date.setMonth(date.getMonth() + 1);
      this.currentDate = date;
    },

    // 回到今天
    today() {
      this.currentDate = new Date();
    },

    // 获取一周开始日期（周日）
    getWeekStart(date) {
      const d = new Date(date);
      const day = d.getDay();
      d.setDate(d.getDate() - day);
      return d;
    },

    // 选择日期
    selectDay(day) {
      if (day.isOtherMonth) {
        // 如果是其他月的日期，切换到那个月
        const [year, month] = day.fullDate.split("-").map(Number);
        this.currentDate = new Date(year, month - 1, 1);
      }
      console.log("选择日期:", day.fullDate);
      this.$message.info(`查看 ${day.fullDate} 的事件`);
    },

    // 显示日期的更多事件
    showDayEvents(day) {
      console.log("查看更多事件:", day.fullDate);
      this.$message.info(`${day.fullDate} 共 ${day.events.length} 个事件`);
    },

    // 打开事件详情
    openEventDetail(event) {
      console.log("打开事件详情:", event);
      this.$message.info(`打开事件详情: ${event.title}`);
      // 实际项目中：window.open(`/event/${event.id}`, '_blank')
    },
  },

  mounted() {
    console.log("LRIS 首页加载完成");
  },
});