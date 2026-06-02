/**
 * LRIS 首页 v2 - 参考首页.png 布局
 * 基于 Vue 2.x + ElementUI
 */

new Vue({
    el: "#app",
    data() {
        return {
            // 轮播图
            carouselData: [
                { title: "欢迎使用科研实验室管理系统", description: "LRIS 是一款专为科研人员设计的实验管理系统，帮助您高效管理项目、仪器、物料和动物实验。", link: "#", color: "linear-gradient(135deg, #c5285c, #e84670)", icon: "ph ph-dna" },
                { title: "仪器预约 - 智能管理", description: "在线预约实验室仪器，实时查看仪器状态，提高设备使用效率。", link: "#", color: "linear-gradient(135deg, #3e3a39, #3d4a5b)", icon: "ph ph-microscope" },
                { title: "项目管理 - 全程跟踪", description: "从立项到结题，全程跟踪项目进度，实时掌握项目状态。", link: "#", color: "linear-gradient(135deg, #409eff, #66b1ff)", icon: "ph ph-flask" },
            ],

            // 快捷入口
            quickLinks: [
                { label: "科研项目管理", icon: "ph ph-flask", link: "/project", color: "linear-gradient(135deg, #c5285c, #e84670)" },
                { label: "仪器共享平台", icon: "ph ph-desktop-tower", link: "/instrument", color: "linear-gradient(135deg, #b02450, #d94a6e)" },
                { label: "研学平台", icon: "ph ph-graduation-cap", link: "/study", color: "linear-gradient(135deg, #d4336a, #ec5c82)" },
                { label: "实验动物管理", icon: "ph ph-paw-print", link: "/animal", color: "linear-gradient(135deg, #a8204f, #c5285c)" },
                { label: "物料管理", icon: "ph ph-package", link: "/material", color: "linear-gradient(135deg, #9d204a, #d4336a)" },
                { label: "文件管理", icon: "ph ph-file-text", link: "/file", color: "linear-gradient(135deg, #cc2d5e, #e8608a)" },
                { label: "环境管理", icon: "ph ph-thermometer", link: "/env", color: "linear-gradient(135deg, #d94a6e, #f08da8)" },
                { label: "BI", icon: "ph ph-chart-bar", link: "/bi", color: "linear-gradient(135deg, #b82856, #df5578)" },
                { label: "系统设置", icon: "ph ph-gear", link: "/settings", color: "linear-gradient(135deg, #9d204a, #b02450)" },
            ],

            // 用户信息
            userInfo: {
                name: "张超",
                department: "分子病理研究室",
                role: "高级研究员",
            },

            // 待办事项
            todoActiveTab: "project",
            todoTabs: [
                { key: "project", label: "项目", count: 2 },
                { key: "instrument", label: "仪器", count: 2 },
                { key: "material", label: "物料", count: 1 },
                { key: "animal", label: "动物", count: 1 },
                { key: "file", label: "文件", count: 1 },
            ],
            todoList: [
                { typeName: "仪器预约", title: "气相色谱仪使用申请", initiator: "Klee", date: "2025-11-11", tab: "instrument" },
                { typeName: "伦理审查", title: "肿瘤标志物检测项目", initiator: "Luna", date: "2025-10-01", tab: "project" },
                { typeName: "设备采购", title: "高速离心机采购申请", initiator: "Milly", date: "2025-09-09", tab: "material" },
                { typeName: "动物实验", title: "小鼠模型构建方案审批", initiator: "Ryan", date: "2025-08-07", tab: "animal" },
                { typeName: "文件审批", title: "实验室安全规范文件", initiator: "Rick", date: "2025-07-07", tab: "file" },
                { typeName: "伦理审查", title: "细胞培养实验方案", initiator: "Tom", date: "2025-09-15", tab: "project" },
                { typeName: "仪器预约", title: "荧光显微镜使用", initiator: "Jack", date: "2025-10-20", tab: "instrument" },
            ],

            // 公告
            noticeList: [
                { title: "【2025.7.9系统维护公告】", time: "2025-11-11", hasAttachment: false },
                { title: "兰卫医学高发病率精准化病理诊断学术论坛——消化道肿瘤专题", time: "2025-10-01", hasAttachment: true },
                { title: "【2025.7.7系统更新公告】", time: "2025-09-09", hasAttachment: false },
                { title: "2025年度兰卫医学中心医院献血倡议", time: "2025-08-07", hasAttachment: true },
                { title: "分子病理学最新研究进展学术论坛", time: "2025-07-07", hasAttachment: false },
                { title: "实验室安全管理规范培训通知", time: "2025-07-07", hasAttachment: false },
            ],

            // 统计数据
            projectStats: { initiating: 2, researching: 3, completed: 15, expiring: 1, overdue: 0 },
            instrumentStats: { inUse: 1, approving: 0, booked: 4 },
            studyStats: { credits: 100, training: 7, courses: 8, exams: 4 },

            // 日历
            calYear: new Date().getFullYear(),
            calMonth: new Date().getMonth() + 1,
            currentDate: new Date(),

            // 今日事件
            todayEvents: [
                { typeName: "仪器", title: "分光光度计使用预约", time: "10:00-12:00", type: "instrument" },
                { typeName: "学习", title: "实验室安全培训考试", time: "14:00-15:00", type: "training" },
                { typeName: "学习", title: "病理诊断技术培训", time: "16:00-18:00", type: "training" },
            ],

            // 事件数据（用于日历标记）
            events: [],
        };
    },

    computed: {
        leftSidebarHeight() {
            return 'auto';
        },

        yearOptions() {
            const y = new Date().getFullYear();
            return [y - 1, y, y + 1];
        },

        filteredTodos() {
            return this.todoList.filter(t => t.tab === this.todoActiveTab);
        },

        calendarDays() {
            const year = this.calYear;
            const month = this.calMonth - 1;
            const firstDay = new Date(year, month, 1);
            const lastDay = new Date(year, month + 1, 0);
            const today = new Date();
            const todayStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;

            const days = [];
            let startWeekday = firstDay.getDay() || 7; // 周一=1

            // 上月填充
            for (let i = startWeekday - 1; i > 0; i--) {
                const d = new Date(year, month, -i + 1);
                days.push({ date: d.getDate(), isOther: true, isToday: false, hasEvent: false });
            }

            // 当月
            for (let i = 1; i <= lastDay.getDate(); i++) {
                const d = new Date(year, month, i);
                const isToday = d.getFullYear() === today.getFullYear() && d.getMonth() === today.getMonth() && d.getDate() === today.getDate();
                const dateKey = `${year}-${month}-${i}`;
                days.push({ date: i, isOther: false, isToday: isToday, hasEvent: this.events.some(e => e.date === dateKey) });
            }

            // 下月填充
            const remaining = 42 - days.length;
            for (let i = 1; i <= remaining; i++) {
                days.push({ date: i, isOther: true, isToday: false, hasEvent: false });
            }

            return days;
        },
    },

    methods: {
        initEvents() {
            const today = new Date();
            const tKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
            this.events = [
                { date: tKey },
            ];
        },

        updateCalendar() {},

        selectDay(day) {
            this.$message.info(`查看 ${this.calYear}年${this.calMonth}月${day.date}日`);
        },

        openProjectList(status) {
            this.$message.info(status ? `项目列表 - ${status}` : "项目列表");
        },

        openInstrumentList(status) {
            this.$message.info(status ? `仪器列表 - ${status}` : "仪器列表");
        },

        openStudyList(type) {
            this.$message.info(`${type}列表`);
        },

        openTodoDetail(item) {
            this.$message.info(`打开: ${item.title}`);
        },

        openNoticeDetail(item) {
            this.$message.info(`打开公告: ${item.title}`);
        },

        openQuickLink(item) {
            this.$message.info(`打开: ${item.label}`);
        },

        openTodoList() {
            this.$message.info("打开待办事项列表");
        },

        openNoticeList() {
            this.$message.info("打开公告列表");
        },
    },

    mounted() {
        this.initEvents();
    },
});