new Vue({
    el: '#app',
    data: {
        currentDataset: 'ds1',
        searchKeyword: '',
        datasetOptions: datasetOptions,
        quickActions: quickActions,
        kpi: kpiData,
        todoList: todoList,
        qualityMetrics: qualityMetrics,
        toolbox: toolboxItems,
        recentActivity: recentActivity,
        recentCohorts: recentCohorts,
        currentUser: currentUser,
        privateDatasets: privateDatasets,

        // 图表实例
        bodyPartChart: null,
        omicsChart: null,
        whoChart: null,

        // 弹窗控制
        importDialogVisible: false,
        importVisibility: '',
        privatePanelVisible: false,
        publishConfirmVisible: false,
        publishTarget: null
    },

    mounted: function () {
        this.$nextTick(function () {
            this.initCharts();
        });
        window.addEventListener('resize', this.handleResize);
    },

    beforeDestroy: function () {
        window.removeEventListener('resize', this.handleResize);
        if (this.bodyPartChart) this.bodyPartChart.dispose();
        if (this.omicsChart) this.omicsChart.dispose();
        if (this.whoChart) this.whoChart.dispose();
    },

    methods: {
        getActivityIcon: function (type) {
            return activityIconMap[type] || 'ph-circle';
        },

        handleUserMenu: function (cmd) {
            if (cmd === 'private') {
                this.privatePanelVisible = true;
            } else if (cmd === 'export') {
                this.$message && this.$message.info('导出报告功能');
            } else if (cmd === 'profile') {
                this.$message && this.$message.info('跳转至个人设置');
            } else if (cmd === 'logout') {
                this.$confirm('确定退出登录？', '提示', { type: 'warning' }).catch(function () {});
            }
        },

        handleResize: function () {
            if (this.bodyPartChart) this.bodyPartChart.resize();
            if (this.omicsChart) this.omicsChart.resize();
            if (this.whoChart) this.whoChart.resize();
        },

        initCharts: function () {
            this.renderBodyPartChart();
            this.renderOmicsChart();
            this.renderWhoChart();
        },

        /* ===== 快捷操作点击 ===== */
        handleQuickAction: function (action) {
            if (action.action === 'import') {
                this.importDialogVisible = true;
                this.importVisibility = '';
            } else if (action.action === 'cohort') {
                this.$message && this.$message.info('跳转至新建队列页面');
            } else if (action.action === 'explore') {
                this.$message && this.$message.info('跳转至数据探索页面');
            } else if (action.action === 'stats') {
                this.$message && this.$message.info('跳转至统计分析页面');
            }
        },

        /* ===== 确认导入 ===== */
        confirmImport: function () {
            if (!this.importVisibility) {
                this.$message && this.$message.warning('请选择数据可见性');
                return;
            }
            var label = this.importVisibility === 'private' ? '私有工作空间' : '基础数据库';
            this.$message && this.$message.success('已创建' + label + '导入任务');
            this.importDialogVisible = false;
        },

        /* ===== 发布私有数据集 ===== */
        startPublish: function (ds) {
            this.publishTarget = ds;
            this.publishConfirmVisible = true;
        },

        confirmPublish: function () {
            if (this.publishTarget) {
                this.$message && this.$message.success('「' + this.publishTarget.name + '」已发布到基础数据库');
                var idx = this.privateDatasets.indexOf(this.publishTarget);
                if (idx > -1) {
                    this.privateDatasets.splice(idx, 1);
                }
            }
            this.publishConfirmVisible = false;
            this.publishTarget = null;
        },

        /* ===== 病例部位分布 - 水平柱状图 ===== */
        renderBodyPartChart: function () {
            var dom = document.getElementById('bodyPartChart');
            if (!dom) return;
            this.bodyPartChart = echarts.init(dom);

            var categories = bodyPartData.categories.slice().reverse();
            var values = bodyPartData.values.slice().reverse();

            var option = {
                tooltip: {
                    trigger: 'axis',
                    axisPointer: { type: 'shadow' },
                    formatter: '{b}: <b>{c}</b> 例'
                },
                grid: {
                    left: 60,
                    right: 40,
                    top: 10,
                    bottom: 20
                },
                xAxis: {
                    type: 'value',
                    axisLine: { show: false },
                    axisTick: { show: false },
                    splitLine: { lineStyle: { color: '#f3f4f6' } },
                    axisLabel: { color: '#9ca3af', fontSize: 11 }
                },
                yAxis: {
                    type: 'category',
                    data: categories,
                    axisLine: { show: false },
                    axisTick: { show: false },
                    axisLabel: { color: '#374151', fontSize: 12 }
                },
                series: [{
                    type: 'bar',
                    data: values,
                    barWidth: 20,
                    itemStyle: {
                        borderRadius: [0, 4, 4, 0],
                        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                            { offset: 0, color: '#c5285c' },
                            { offset: 1, color: '#e84670' }
                        ])
                    },
                    emphasis: {
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                                { offset: 0, color: '#a01e48' },
                                { offset: 1, color: '#c5285c' }
                            ])
                        }
                    },
                    label: {
                        show: true,
                        position: 'right',
                        color: '#6b7280',
                        fontSize: 11
                    }
                }]
            };

            this.bodyPartChart.setOption(option);
        },

        /* ===== 组学分布 - 环形图 ===== */
        renderOmicsChart: function () {
            var dom = document.getElementById('omicsChart');
            if (!dom) return;
            this.omicsChart = echarts.init(dom);

            var colors = ['#c5285c', '#1e293b', '#7c3aed', '#059669'];
            var self = this;

            var option = {
                tooltip: {
                    trigger: 'item',
                    formatter: function (params) {
                        return params.name + '<br/>样本数: <b>' + params.value.toLocaleString() + '</b><br/>占比: <b>' + params.percent + '%</b>';
                    }
                },
                legend: {
                    orient: 'vertical',
                    right: 10,
                    top: 'center',
                    itemWidth: 10,
                    itemHeight: 10,
                    textStyle: { color: '#374151', fontSize: 12 }
                },
                series: [{
                    type: 'pie',
                    radius: ['45%', '70%'],
                    center: ['38%', '50%'],
                    avoidLabelOverlap: false,
                    color: colors,
                    label: {
                        show: true,
                        position: 'center',
                        formatter: function () {
                            var total = 0;
                            omicsData.forEach(function (d) { total += d.value; });
                            return '{total|' + total.toLocaleString() + '}\n{label|总样本数}';
                        },
                        rich: {
                            total: { fontSize: 22, fontWeight: 700, color: '#1f2937', lineHeight: 30 },
                            label: { fontSize: 12, color: '#9ca3af', lineHeight: 20 }
                        }
                    },
                    emphasis: {
                        label: { show: true },
                        itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.15)' }
                    },
                    labelLine: { show: false },
                    data: omicsData.map(function (d, i) {
                        return {
                            name: d.name,
                            value: d.value,
                            itemStyle: { color: colors[i] }
                        };
                    })
                }]
            };

            this.omicsChart.setOption(option);
        },

        /* ===== WHO肿瘤分类 - 树形图 ===== */
        renderWhoChart: function () {
            var dom = document.getElementById('whoChart');
            if (!dom) return;
            this.whoChart = echarts.init(dom);

            var colorPalette = ['#c5285c', '#e84670', '#d58591', '#1e293b', '#475569', '#7c3aed', '#059669'];

            function assignColors(nodes, depth) {
                nodes.forEach(function (node, idx) {
                    node.itemStyle = {
                        color: colorPalette[idx % colorPalette.length],
                        borderColor: '#fff',
                        borderWidth: depth === 0 ? 3 : 1
                    };
                    if (node.children) {
                        node.children.forEach(function (child, ci) {
                            child.itemStyle = {
                                color: colorPalette[idx % colorPalette.length],
                                borderColor: '#fff',
                                borderWidth: 1,
                                opacity: 0.8 - ci * 0.15
                            };
                            if (child.children) {
                                assignColors(child.children, depth + 1);
                            }
                        });
                    }
                });
            }
            assignColors(whoDiseaseData.children, 0);

            var option = {
                tooltip: {
                    trigger: 'item',
                    triggerOn: 'mousemove',
                    formatter: function (params) {
                        var path = [];
                        var info = params.treePathInfo;
                        if (info) {
                            info.forEach(function (n) {
                                if (n.name) path.push(n.name);
                            });
                        }
                        return path.join(' > ') + '<br/>病例数: <b>' + (params.value || '-') + '</b>';
                    }
                },
                series: [{
                    type: 'tree',
                    data: [whoDiseaseData],
                    top: '5%',
                    left: '15%',
                    bottom: '5%',
                    right: '20%',
                    symbolSize: 10,
                    orient: 'LR',
                    label: {
                        position: 'left',
                        verticalAlign: 'middle',
                        align: 'right',
                        fontSize: 12,
                        color: '#374151'
                    },
                    leaves: {
                        label: {
                            position: 'right',
                            verticalAlign: 'middle',
                            align: 'left',
                            fontSize: 11,
                            color: '#6b7280'
                        }
                    },
                    lineStyle: {
                        color: '#d1d5db',
                        width: 1.5,
                        curveness: 0.5
                    },
                    emphasis: {
                        focus: 'descendant',
                        itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.2)' }
                    },
                    expandAndCollapse: true,
                    animationDuration: 550,
                    animationDurationUpdate: 750
                }]
            };

            this.whoChart.setOption(option);
        }
    }
});