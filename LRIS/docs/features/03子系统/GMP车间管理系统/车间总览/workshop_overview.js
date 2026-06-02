/**
 * GMP车间管理系统 - 车间总览看板 v4
 * 图例切换、分类下拉联动、无设备选择器
 * 基于 Vue 2.x + ElementUI
 */

new Vue({
    el: "#app",
    data() {
        const today = new Date();
        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(today.getDate() - 7);
        const fmt = (d) => {
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, "0");
            const day = String(d.getDate()).padStart(2, "0");
            return `${y}-${m}-${day}`;
        };

        return {
            workshops: workshopData.workshops,
            categories: workshopData.categories,
            currentWorkshopId: 1,

            dateRange: [fmt(sevenDaysAgo), fmt(today)],
            displayGranularity: "day",
            pickerOptions: {
                disabledDate(time) { return time.getTime() > Date.now(); },
                shortcuts: [
                    { text: "今天", onClick(p) { p.$emit("pick", [new Date(), new Date()]); } },
                    { text: "最近一周", onClick(p) { const e = new Date(); const s = new Date(); s.setDate(s.getDate() - 7); p.$emit("pick", [s, e]); } },
                    { text: "最近一个月", onClick(p) { const e = new Date(); const s = new Date(); s.setMonth(s.getMonth() - 1); p.$emit("pick", [s, e]); } },
                    { text: "最近三个月", onClick(p) { const e = new Date(); const s = new Date(); s.setMonth(s.getMonth() - 3); p.$emit("pick", [s, e]); } }
                ]
            },

            selectedCategories: ["temp", "humi", "pres", "clean", "wind", "other"],
            chartSelectedCategories: ["temp", "humi", "pres", "clean", "wind", "other"],

            // 图例可见状态：{ deviceId: true/false }
            legendVisible: {},

            alarmRecords: workshopData.alarmRecords,
            userInfo: workshopData.userInfo,

            chartViewStart: 0,
            chartViewEnd: 1,
            isDragging: false,
            dragType: null,
            dragStartX: 0,
            dragStartViewStart: 0,
            dragStartViewEnd: 0,

            tooltip: { visible: false, x: 0, y: 0, time: "", items: [] },

            colorPool: [
                "#f56c6c", "#409eff", "#67c23a", "#e6a23c", "#9b59b6",
                "#1abc9c", "#e74c3c", "#3498db", "#2ecc71", "#f39c12",
                "#8e44ad", "#16a085", "#d35400", "#2c3e50", "#27ae60"
            ],

            _chartParams: null
        };
    },

    computed: {
        currentDevices() {
            return workshopData.devices[this.currentWorkshopId] || [];
        },
        filteredDevices() {
            return this.currentDevices.filter(d => this.selectedCategories.includes(d.category));
        },
        // 图表筛选设备（根据chartSelectedCategories）
        chartFilteredDevices() {
            return this.currentDevices.filter(d => this.chartSelectedCategories.includes(d.category));
        },
        // 图表中可见的设备（根据legendVisible过滤）
        chartDevices() {
            return this.chartFilteredDevices.filter(d => this.legendVisible[d.id] !== false);
        },
        currentAlarms() {
            return this.alarmRecords.filter(a => a.workshopId === this.currentWorkshopId);
        },
        workshopStats() {
            const devices = this.currentDevices;
            const total = devices.length;
            const online = devices.filter(d => d.status === "online").length;
            const alarms = this.currentAlarms.filter(a => a.status === "待处理").length;
            return {
                totalDevices: total,
                onlineDevices: online,
                todayAlarms: alarms,
                onlineRate: total > 0 ? Math.round((online / total) * 1000) / 10 : 0
            };
        },
        statCardCategories() {
            const targetIds = ["temp", "humi", "pres", "clean"];
            return targetIds.map(catId => {
                const cat = this.categories.find(c => c.id === catId);
                const devs = this.currentDevices.filter(d => d.category === catId);
                let maxVal = -Infinity, minVal = Infinity;
                let normalCount = 0, offlineCount = 0;
                const unit = devs.length > 0 ? devs[0].unit : "";
                devs.forEach(d => {
                    const v = this.getLatestValue(d);
                    if (v !== "--") {
                        const fv = parseFloat(v);
                        if (fv > maxVal) maxVal = fv;
                        if (fv < minVal) minVal = fv;
                    }
                    if (d.status === "online") normalCount++;
                    if (d.status === "offline") offlineCount++;
                });
                const fmtVal = (val) => {
                    if (val === -Infinity || val === Infinity) return "--";
                    return Math.abs(val) >= 1000 ? (val / 1000).toFixed(2) + "k" : val.toFixed(val < 10 ? 2 : 1);
                };
                return {
                    id: catId, name: cat.name, icon: cat.icon, color: cat.color,
                    deviceCount: devs.length, unit,
                    maxValue: fmtVal(maxVal), minValue: fmtVal(minVal),
                    normalCount, offlineCount
                };
            });
        },
        sliderRangeStyle() {
            return { left: this.chartViewStart * 100 + "%", width: (this.chartViewEnd - this.chartViewStart) * 100 + "%" };
        },
        sliderLeftPercent() { return this.chartViewStart * 100; },
        sliderRightPercent() { return this.chartViewEnd * 100; },
        sliderStartTime() { return this.minutesToTimeStr(Math.floor(this.totalMinutes() * this.chartViewStart)); },
        sliderEndTime() { return this.minutesToTimeStr(Math.floor(this.totalMinutes() * this.chartViewEnd)); }
    },

    methods: {
        // === 车间切换 ===
        onWorkshopChange(val) {
            this.currentWorkshopId = val;
            this.initLegendVisible();
            this.resetChartView();
            this.$nextTick(() => this.drawChart());
        },

        // === 分类筛选（下拉多选） ===
        onCategorySelectChange() {
            this.updateLegendForFiltered();
            this.$nextTick(() => this.drawChart());
        },
        onChartCategoryChange() {
            this.updateLegendForChart();
            this.$nextTick(() => this.drawChart());
        },

        // === 图例切换 ===
        toggleLegend(deviceId) {
            this.$set(this.legendVisible, deviceId, !this.legendVisible[deviceId]);
            this.drawChart();
        },

        // 初始化图例可见性：所有chartFiltered设备默认可见
        initLegendVisible() {
            const vis = {};
            this.chartFilteredDevices.forEach(d => { vis[d.id] = true; });
            this.legendVisible = vis;
        },
        // 当分类筛选变化时，新增设备默认可见，移除不可见的
        updateLegendForFiltered() {
            const vis = {};
            this.filteredDevices.forEach(d => {
                vis[d.id] = this.legendVisible[d.id] !== false;
            });
            this.legendVisible = vis;
        },
        updateLegendForChart() {
            const vis = {};
            this.chartFilteredDevices.forEach(d => {
                vis[d.id] = this.legendVisible[d.id] !== false;
            });
            this.legendVisible = vis;
        },

        getCategoryColor(catId) {
            const cat = this.categories.find(c => c.id === catId);
            return cat ? cat.color : "#909399";
        },
        getCategoryName(catId) {
            const cat = this.categories.find(c => c.id === catId);
            return cat ? cat.name : "未知";
        },

        // === 日期/粒度 ===
        onDateRangeChange() { this.resetChartView(); this.drawChart(); },
        onGranularityChange() { this.drawChart(); },

        // === 工具 ===
        totalMinutes() {
            if (!this.dateRange || !this.dateRange[0] || !this.dateRange[1]) return 1440;
            const d1 = new Date(this.dateRange[0]);
            const d2 = new Date(this.dateRange[1]);
            return Math.max(1, Math.round((d2 - d1) / 60000));
        },
        minutesToTimeStr(minutes) {
            const h = Math.floor(minutes / 60);
            const m = Math.floor(minutes % 60);
            return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
        },
        getLatestValue(device) {
            if (!device.timeSeries || device.timeSeries.length === 0) return "--";
            return device.timeSeries[device.timeSeries.length - 1].value;
        },
        getValueClass(device) {
            const val = this.getLatestValue(device);
            if (val === "--") return "";
            const v = parseFloat(val);
            if (v < device.normalMin || v > device.normalMax) return "val-danger";
            return "val-normal";
        },
        getAlarmRowClass(device) {
            if (device.status === "alarm_upper") return "row-alarm-upper";
            if (device.status === "alarm_lower") return "row-alarm-lower";
            return "";
        },
        getStatusLabel(status) {
            const map = { online: "在线", alarm_upper: "超上限", alarm_lower: "低于下限", offline: "离线" };
            return map[status] || status;
        },

        refreshData() {
            this.$message.info("正在刷新数据...");
            setTimeout(() => { this.drawChart(); this.$message.success("数据已刷新"); }, 500);
        },
        openAlarmList() { this.$message.info("打开报警列表"); },
        openAlarmDetail(alarm) { this.$message.info("报警详情: " + alarm.type + " - " + alarm.deviceName); },

        // === 图表缩放/平移 ===
        resetChartView() { this.chartViewStart = 0; this.chartViewEnd = 1; },
        handleWheel(e) {
            e.preventDefault();
            const rect = this.$refs.chartContainer.getBoundingClientRect();
            const mouseX = (e.clientX - rect.left) / rect.width;
            const delta = e.deltaY > 0 ? 0.05 : -0.05;
            const range = this.chartViewEnd - this.chartViewStart;
            const newRange = Math.max(0.02, Math.min(1, range + delta));
            const ratio = (mouseX - this.chartViewStart) / range;
            let newStart = mouseX - ratio * newRange;
            let newEnd = newStart + newRange;
            if (newStart < 0) { newStart = 0; newEnd = newRange; }
            if (newEnd > 1) { newEnd = 1; newStart = 1 - newRange; }
            this.chartViewStart = newStart;
            this.chartViewEnd = newEnd;
            this.drawChart();
        },
        startSliderDrag(e) {
            this.isDragging = true; this.dragType = "pan";
            this.dragStartX = e.clientX; this.dragStartViewStart = this.chartViewStart; this.dragStartViewEnd = this.chartViewEnd;
            document.addEventListener("mousemove", this.onDragMove);
            document.addEventListener("mouseup", this.onDragEnd);
        },
        startHandleDrag(handle, e) {
            this.isDragging = true; this.dragType = handle;
            this.dragStartX = e.clientX; this.dragStartViewStart = this.chartViewStart; this.dragStartViewEnd = this.chartViewEnd;
            document.addEventListener("mousemove", this.onDragMove);
            document.addEventListener("mouseup", this.onDragEnd);
        },
        onDragMove(e) {
            if (!this.isDragging) return;
            const track = this.$refs.sliderTrack;
            if (!track) return;
            const rect = track.getBoundingClientRect();
            const dx = (e.clientX - this.dragStartX) / rect.width;
            if (this.dragType === "pan") {
                let range = this.dragStartViewEnd - this.dragStartViewStart;
                let ns = this.dragStartViewStart + dx;
                let ne = ns + range;
                if (ns < 0) { ns = 0; ne = range; }
                if (ne > 1) { ne = 1; ns = 1 - range; }
                this.chartViewStart = ns; this.chartViewEnd = ne;
            } else if (this.dragType === "left") {
                this.chartViewStart = Math.max(0, Math.min(this.chartViewEnd - 0.02, this.dragStartViewStart + dx));
            } else if (this.dragType === "right") {
                this.chartViewEnd = Math.min(1, Math.max(this.chartViewStart + 0.02, this.dragStartViewEnd + dx));
            }
            this.drawChart();
        },
        onDragEnd() {
            this.isDragging = false; this.dragType = null;
            document.removeEventListener("mousemove", this.onDragMove);
            document.removeEventListener("mouseup", this.onDragEnd);
        },

        // === 图表绘制 ===
        drawChart() {
            const canvas = this.$refs.trendChart;
            if (!canvas) return;
            const container = this.$refs.chartContainer;
            const ctx = canvas.getContext("2d");
            const dpr = window.devicePixelRatio || 1;
            canvas.width = container.offsetWidth * dpr;
            canvas.height = container.offsetHeight * dpr;
            canvas.style.width = container.offsetWidth + "px";
            canvas.style.height = container.offsetHeight + "px";
            ctx.scale(dpr, dpr);

            const W = container.offsetWidth, H = container.offsetHeight;
            const pad = { top: 24, right: 20, bottom: 32, left: 56 };
            const cW = W - pad.left - pad.right, cH = H - pad.top - pad.bottom;
            ctx.clearRect(0, 0, W, H);

            const devices = this.chartDevices;
            if (devices.length === 0) {
                ctx.fillStyle = "#909399"; ctx.font = "14px sans-serif"; ctx.textAlign = "center";
                ctx.fillText("请通过图例选择要显示的设备", W / 2, H / 2);
                this._chartParams = null;
                return;
            }

            const totalMin = this.totalMinutes();
            const startMin = Math.floor(totalMin * this.chartViewStart);
            const endMin = Math.floor(totalMin * this.chartViewEnd);
            const visibleMin = endMin - startMin || 1;
            const step = Math.max(1, Math.floor(1440 / 500));

            let yMin = Infinity, yMax = -Infinity;
            devices.forEach(dev => {
                const ts = dev.timeSeries;
                for (let i = startMin; i <= endMin && i < ts.length; i += step) {
                    const v = ts[i].value;
                    if (v < yMin) yMin = v;
                    if (v > yMax) yMax = v;
                }
            });
            if (yMin === Infinity) { yMin = 0; yMax = 100; }
            const yRange = yMax - yMin || 1;
            yMin -= yRange * 0.05; yMax += yRange * 0.05;

            this.drawGridLines(ctx, pad, cW, cH, yMin, yMax, startMin, endMin, visibleMin);

            devices.forEach((dev) => {
                const colorIdx = this.chartFilteredDevices.findIndex(d => d.id === dev.id);
                const color = this.colorPool[colorIdx >= 0 ? colorIdx % this.colorPool.length : 0];
                const ts = dev.timeSeries;
                ctx.strokeStyle = color; ctx.lineWidth = 1.8; ctx.beginPath();
                let started = false;
                for (let i = startMin; i <= endMin && i < ts.length; i += step) {
                    const x = pad.left + ((i - startMin) / visibleMin) * cW;
                    const y = pad.top + cH - ((ts[i].value - yMin) / (yMax - yMin)) * cH;
                    if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
                }
                ctx.stroke();
            });

            this._chartParams = { pad, cW, cH, W, H, yMin, yMax, startMin, endMin, visibleMin, devices };
        },

        drawGridLines(ctx, pad, cW, cH, yMin, yMax, startMin, endMin, visibleMin) {
            const gridCount = 6;
            ctx.strokeStyle = "#eee"; ctx.lineWidth = 1; ctx.fillStyle = "#909399"; ctx.font = "11px sans-serif";
            ctx.textAlign = "right";
            for (let i = 0; i <= gridCount; i++) {
                const y = pad.top + (cH / gridCount) * i;
                ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + cW, y); ctx.stroke();
                const val = yMax - ((yMax - yMin) / gridCount) * i;
                ctx.fillText(Math.abs(val) >= 1000 ? (val / 1000).toFixed(1) + "k" : val.toFixed(val < 10 ? 1 : 0), pad.left - 6, y + 4);
            }
            const xLabelCount = Math.min(12, Math.floor(visibleMin / 30));
            ctx.textAlign = "center";
            for (let i = 0; i <= xLabelCount; i++) {
                const x = pad.left + (cW / xLabelCount) * i;
                ctx.beginPath(); ctx.moveTo(x, pad.top); ctx.lineTo(x, pad.top + cH); ctx.stroke();
                ctx.fillText(this.minutesToTimeStr(startMin + (visibleMin / xLabelCount) * i), x, pad.top + cH + 16);
            }
        },

        handleChartMouseMove(e) {
            const params = this._chartParams;
            if (!params) return;
            const rect = this.$refs.chartContainer.getBoundingClientRect();
            const mx = e.clientX - rect.left, my = e.clientY - rect.top;
            if (mx < params.pad.left || mx > params.pad.left + params.cW || my < params.pad.top || my > params.pad.top + params.cH) {
                this.tooltip.visible = false; return;
            }
            const minute = Math.floor(params.startMin + ((mx - params.pad.left) / params.cW) * params.visibleMin);
            this.tooltip.visible = true;
            this.tooltip.time = this.minutesToTimeStr(minute);
            this.tooltip.x = Math.min(mx + 12, params.W - 200);
            this.tooltip.y = Math.max(my - 10, 0);
            this.tooltip.items = params.devices.map((dev) => {
                const colorIdx = this.chartFilteredDevices.findIndex(d => d.id === dev.id);
                const ts = dev.timeSeries;
                return {
                    name: dev.name,
                    value: (minute < ts.length) ? ts[minute].value : "--",
                    unit: dev.unit,
                    color: this.colorPool[colorIdx >= 0 ? colorIdx % this.colorPool.length : 0]
                };
            });
        },
        handleChartMouseLeave() { this.tooltip.visible = false; },

        bindChartEvents() {
            const c = this.$refs.chartContainer;
            if (!c) return;
            c.addEventListener("wheel", this.handleWheel, { passive: false });
            c.addEventListener("mousemove", this.handleChartMouseMove);
            c.addEventListener("mouseleave", this.handleChartMouseLeave);
        },
        unbindChartEvents() {
            const c = this.$refs.chartContainer;
            if (!c) return;
            c.removeEventListener("wheel", this.handleWheel);
            c.removeEventListener("mousemove", this.handleChartMouseMove);
            c.removeEventListener("mouseleave", this.handleChartMouseLeave);
        }
    },

    mounted() {
        this.initLegendVisible();
        this.$nextTick(() => { this.bindChartEvents(); this.drawChart(); });
        window.addEventListener("resize", () => this.drawChart());
    },

    beforeDestroy() { this.unbindChartEvents(); }
});