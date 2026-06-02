new Vue({
    el: '#app',
    data: {
        currentView: 'platform',
        currentDataset: 'ds1',
        searchKeyword: '',
        datasetOptions: datasetOptions,
        quickActions: quickActions,
        kpi: kpiData,
        recentActivity: recentActivity,
        toolbox: toolboxItems,
        personal: personalData,

        // 图表实例
        bodyPartChart: null,
        omicsChart: null,
        whoChart: null,
        whoDetailCharts: {},

        // WHO 详情面板
        whoDetailVisible: false,
        whoDetailName: '',
        whoDetailInfo: null,

        // 人体轮廓高亮
        activeBodyPart: ''
    },

    mounted: function () {
        this.$nextTick(function () {
            this.initCharts();
        });
        window.addEventListener('resize', this.handleResize);
    },

    beforeDestroy: function () {
        window.removeEventListener('resize', this.handleResize);
        this.disposeAllCharts();
    },

    methods: {
        getActivityIcon: function (type) {
            return activityIconMap[type] || 'ph-circle';
        },

        handleResize: function () {
            if (this.bodyPartChart) this.bodyPartChart.resize();
            if (this.omicsChart) this.omicsChart.resize();
            if (this.whoChart) this.whoChart.resize();
        },

        disposeAllCharts: function () {
            if (this.bodyPartChart) this.bodyPartChart.dispose();
            if (this.omicsChart) this.omicsChart.dispose();
            if (this.whoChart) this.whoChart.dispose();
            this.disposeDetailCharts();
        },

        initCharts: function () {
            this.renderBodyPartChart();
            this.renderOmicsChart();
            this.renderWhoChart();
        },

        switchView: function (view) {
            this.currentView = view;
            var self = this;
            this.$nextTick(function () {
                if (view === 'platform') {
                    self.initCharts();
                }
            });
        },

        handleQuickAction: function (action) {
            this.$message && this.$message.info('功能: ' + action.label);
        },

        /* ===== 人体部位高亮 ===== */
        getBodyPartStyle: function (partName) {
            var pos = bodyPartData.positions[partName];
            if (!pos) return { display: 'none' };
            return {
                left: pos.x + '%',
                top: pos.y + '%'
            };
        },

        isBodyPartActive: function (partName) {
            return this.activeBodyPart === partName;
        },

        /* ===== WHO 详情面板 ===== */
        openWhoDetail: function (name) {
            this.whoDetailName = name;
            this.whoDetailInfo = whoDetailData[name] || defaultDetail;
            this.whoDetailVisible = true;
            this.disposeDetailCharts();
            var self = this;
            this.$nextTick(function () {
                self.renderDetailCharts(name);
            });
        },

        closeWhoDetail: function () {
            this.whoDetailVisible = false;
            this.disposeDetailCharts();
        },

        disposeDetailCharts: function () {
            var self = this;
            ['genderChart', 'ageChart', 'stageChart'].forEach(function (key) {
                if (self.whoDetailCharts[key]) {
                    self.whoDetailCharts[key].dispose();
                    self.whoDetailCharts[key] = null;
                }
            });
        },

        renderDetailCharts: function (name) {
            var info = this.whoDetailInfo;
            if (!info) return;

            // 性别分布 - 饼图
            var genderDom = document.getElementById('detailGenderChart');
            if (genderDom) {
                this.whoDetailCharts.genderChart = echarts.init(genderDom);
                this.whoDetailCharts.genderChart.setOption({
                    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
                    color: ['#3b82f6', '#ec4899'],
                    series: [{
                        type: 'pie', radius: ['40%', '65%'], center: ['50%', '55%'],
                        label: { show: true, fontSize: 11, formatter: '{b}\n{d}%' },
                        data: info.gender
                    }]
                });
            }

            // 年龄分布 - 柱状图
            var ageDom = document.getElementById('detailAgeChart');
            if (ageDom) {
                this.whoDetailCharts.ageChart = echarts.init(ageDom);
                this.whoDetailCharts.ageChart.setOption({
                    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
                    grid: { left: 40, right: 10, top: 10, bottom: 24 },
                    xAxis: { type: 'category', data: info.ageGroups.map(function(d){ return d.name; }), axisLabel: { fontSize: 10 } },
                    yAxis: { type: 'value', axisLine: { show: false }, splitLine: { lineStyle: { color: '#f3f4f6' } } },
                    series: [{
                        type: 'bar', data: info.ageGroups.map(function(d){ return d.value; }), barWidth: 24,
                        itemStyle: { borderRadius: [3, 3, 0, 0], color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: '#c5285c' }, { offset: 1, color: '#e84670' }
                        ])}
                    }]
                });
            }

            // 分期分布 - 柱状图
            var stageDom = document.getElementById('detailStageChart');
            if (stageDom) {
                this.whoDetailCharts.stageChart = echarts.init(stageDom);
                this.whoDetailCharts.stageChart.setOption({
                    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
                    grid: { left: 40, right: 10, top: 10, bottom: 24 },
                    xAxis: { type: 'category', data: info.stages.map(function(d){ return d.name; }), axisLabel: { fontSize: 10 } },
                    yAxis: { type: 'value', axisLine: { show: false }, splitLine: { lineStyle: { color: '#f3f4f6' } } },
                    series: [{
                        type: 'bar', data: info.stages.map(function(d){ return d.value; }), barWidth: 28,
                        itemStyle: { borderRadius: [3, 3, 0, 0], color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: '#1e293b' }, { offset: 1, color: '#475569' }
                        ])}
                    }]
                });
            }
        },

        /* ===== 病例部位分布 - 水平柱状图 ===== */
        renderBodyPartChart: function () {
            var dom = document.getElementById('bodyPartChart');
            if (!dom) return;
            this.bodyPartChart = echarts.init(dom);
            var self = this;

            var categories = bodyPartData.categories.slice().reverse();
            var values = bodyPartData.values.slice().reverse();

            this.bodyPartChart.setOption({
                tooltip: {
                    trigger: 'axis',
                    axisPointer: { type: 'shadow' },
                    formatter: '{b}: <b>{c}</b> 例'
                },
                grid: { left: 60, right: 40, top: 10, bottom: 20 },
                xAxis: {
                    type: 'value', axisLine: { show: false }, axisTick: { show: false },
                    splitLine: { lineStyle: { color: '#f3f4f6' } }, axisLabel: { color: '#9ca3af', fontSize: 11 }
                },
                yAxis: {
                    type: 'category', data: categories, axisLine: { show: false }, axisTick: { show: false },
                    axisLabel: { color: '#374151', fontSize: 12 }
                },
                series: [{
                    type: 'bar', data: values, barWidth: 20,
                    itemStyle: {
                        borderRadius: [0, 4, 4, 0],
                        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                            { offset: 0, color: '#c5285c' }, { offset: 1, color: '#e84670' }
                        ])
                    },
                    label: { show: true, position: 'right', color: '#6b7280', fontSize: 11 }
                }]
            });

            // 鼠标悬停时高亮人体部位
            this.bodyPartChart.on('mouseover', function (params) {
                if (params.componentType === 'series') {
                    var partName = categories[params.dataIndex];
                    // 反转回来（因为 categories 是反转的）
                    var originalIndex = bodyPartData.categories.length - 1 - params.dataIndex;
                    self.activeBodyPart = bodyPartData.categories[originalIndex];
                }
            });
            this.bodyPartChart.on('mouseout', function () {
                self.activeBodyPart = '';
            });
        },

        /* ===== 组学分布 - 环形图 ===== */
        renderOmicsChart: function () {
            var dom = document.getElementById('omicsChart');
            if (!dom) return;
            this.omicsChart = echarts.init(dom);
            var colors = ['#c5285c', '#1e293b', '#7c3aed', '#059669'];

            this.omicsChart.setOption({
                tooltip: {
                    trigger: 'item',
                    formatter: function (p) { return p.name + '<br/>样本数: <b>' + p.value.toLocaleString() + '</b><br/>占比: <b>' + p.percent + '%</b>'; }
                },
                legend: {
                    orient: 'vertical', right: 10, top: 'center', itemWidth: 10, itemHeight: 10,
                    textStyle: { color: '#374151', fontSize: 12 }
                },
                series: [{
                    type: 'pie', radius: ['45%', '70%'], center: ['38%', '50%'], avoidLabelOverlap: false, color: colors,
                    label: {
                        show: true, position: 'center',
                        formatter: function () {
                            var total = 0; omicsData.forEach(function (d) { total += d.value; });
                            return '{total|' + total.toLocaleString() + '}\n{label|总样本数}';
                        },
                        rich: {
                            total: { fontSize: 22, fontWeight: 700, color: '#1f2937', lineHeight: 30 },
                            label: { fontSize: 12, color: '#9ca3af', lineHeight: 20 }
                        }
                    },
                    labelLine: { show: false },
                    data: omicsData.map(function (d, i) { return { name: d.name, value: d.value, itemStyle: { color: colors[i] } }; })
                }]
            });
        },

        /* ===== WHO 肿瘤分类 - 树形图 ===== */
        renderWhoChart: function () {
            var dom = document.getElementById('whoChart');
            if (!dom) return;
            this.whoChart = echarts.init(dom);
            var self = this;

            var colorPalette = ['#c5285c', '#e84670', '#d58591', '#1e293b', '#475569', '#7c3aed', '#059669'];

            function assignColors(nodes, depth) {
                nodes.forEach(function (node, idx) {
                    node.itemStyle = {
                        color: colorPalette[idx % colorPalette.length],
                        borderColor: '#fff', borderWidth: depth === 0 ? 3 : 1
                    };
                    if (node.children) {
                        node.children.forEach(function (child, ci) {
                            child.itemStyle = {
                                color: colorPalette[idx % colorPalette.length],
                                borderColor: '#fff', borderWidth: 1, opacity: 0.8 - ci * 0.15
                            };
                            if (child.children) assignColors(child.children, depth + 1);
                        });
                    }
                });
            }
            assignColors(whoDiseaseData.children, 0);

            this.whoChart.setOption({
                tooltip: {
                    trigger: 'item', triggerOn: 'mousemove',
                    formatter: function (p) {
                        var path = []; var info = p.treePathInfo;
                        if (info) info.forEach(function (n) { if (n.name) path.push(n.name); });
                        return path.join(' > ') + '<br/>病例数: <b>' + (p.value || '-') + '</b>';
                    }
                },
                series: [{
                    type: 'tree', data: [whoDiseaseData],
                    top: '5%', left: '15%', bottom: '5%', right: '20%',
                    symbolSize: 10, orient: 'LR',
                    label: { position: 'left', verticalAlign: 'middle', align: 'right', fontSize: 12, color: '#374151' },
                    leaves: { label: { position: 'right', verticalAlign: 'middle', align: 'left', fontSize: 11, color: '#6b7280' } },
                    lineStyle: { color: '#d1d5db', width: 1.5, curveness: 0.5 },
                    emphasis: { focus: 'descendant', itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.2)' } },
                    expandAndCollapse: true,
                    animationDuration: 550, animationDurationUpdate: 750
                }]
            });

            // 点击节点打开详情面板
            this.whoChart.on('click', function (params) {
                if (params.data && params.data.value) {
                    var name = params.name;
                    // 如果是子节点，尝试用父节点名称
                    var parentName = '';
                    if (params.treePathInfo && params.treePathInfo.length >= 2) {
                        parentName = params.treePathInfo[1].name;
                    }
                    // 优先用自身名称，其次用父名称
                    if (whoDetailData[name]) {
                        self.openWhoDetail(name);
                    } else if (whoDetailData[parentName]) {
                        self.openWhoDetail(parentName);
                    } else {
                        // 用默认数据，但显示名称
                        self.whoDetailName = name;
                        self.whoDetailInfo = defaultDetail;
                        self.whoDetailVisible = true;
                        self.$nextTick(function () { self.renderDetailCharts(name); });
                    }
                }
            });
        }
    }
});