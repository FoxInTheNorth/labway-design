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

        // WHO 行内详情
        whoDetailVisible: false,
        whoDetailName: '',
        whoDetailInfo: null,

        // 人体部位高亮
        activeBodyPart: '',

        // ===== 搜索增强 =====
        searchMode: 'keyword', // 'keyword' | 'gene' | 'nl'
        searchResultsVisible: false,
        searchLoading: false,
        searchTriggerId: 0,
        suggestions: searchSuggestions,

        // 关键词搜索
        keywordSearch: '',
        keywordResults: [],

        // 基因位点搜索
        geneName: '',
        geneVariant: '',
        geneFreqThreshold: 1,
        geneAutocompleteVisible: false,
        geneResult: null,

        // 自然语言搜索
        nlQuery: '',
        nlAnswer: null,

        // 搜索结果图表实例
        geneCharts: {},

        // 滚动监听
        bannerCollapsed: false
    },

    computed: {
        filteredGenes: function () {
            if (!this.geneName) return [];
            var keyword = this.geneName.toUpperCase();
            return geneAutocompleteList.filter(function (g) {
                return g.indexOf(keyword) !== -1;
            }).slice(0, 8);
        }
    },

    mounted: function () {
        var self = this;
        this.$nextTick(function () {
            self.initCharts();
        });
        window.addEventListener('resize', this.handleResize);
        window.addEventListener('scroll', this.handleScroll);
    },

    beforeDestroy: function () {
        window.removeEventListener('resize', this.handleResize);
        window.removeEventListener('scroll', this.handleScroll);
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

        handleScroll: function () {
            var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            var shouldCollapse = scrollTop > 60;
            if (shouldCollapse !== this.bannerCollapsed) {
                this.bannerCollapsed = shouldCollapse;
                var banner = document.querySelector('.hero-banner');
                if (banner) {
                    if (shouldCollapse) {
                        banner.classList.add('collapsed');
                    } else {
                        banner.classList.remove('collapsed');
                    }
                }
                // resize charts after transition
                var self = this;
                setTimeout(function () {
                    if (self.bodyPartChart) self.bodyPartChart.resize();
                    if (self.omicsChart) self.omicsChart.resize();
                    if (self.whoChart) self.whoChart.resize();
                }, 450);
            }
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
            return { left: pos.x + '%', top: pos.y + '%' };
        },

        isBodyPartActive: function (partName) {
            return this.activeBodyPart === partName;
        },

        /* ===== WHO 行内详情 ===== */
        openWhoDetail: function (name) {
            this.whoDetailName = name;
            this.whoDetailInfo = whoDetailData[name] || defaultDetail;
            this.whoDetailVisible = true;
            this.disposeDetailCharts();
            var self = this;
            setTimeout(function () {
                self.renderDetailCharts();
                if (self.whoChart) self.whoChart.resize();
            }, 380);
        },

        closeWhoDetail: function () {
            this.whoDetailVisible = false;
            this.disposeDetailCharts();
            var self = this;
            setTimeout(function () {
                if (self.whoChart) self.whoChart.resize();
            }, 380);
        },

        disposeDetailCharts: function () {
            var self = this;
            ['detailGenderChart', 'detailAgeChart', 'detailStageChart'].forEach(function (key) {
                if (self.whoDetailCharts[key]) {
                    self.whoDetailCharts[key].dispose();
                    self.whoDetailCharts[key] = null;
                }
            });
        },

        renderDetailCharts: function () {
            var info = this.whoDetailInfo;
            if (!info) return;

            var genderDom = document.getElementById('detailGenderChart');
            if (genderDom) {
                this.whoDetailCharts.detailGenderChart = echarts.init(genderDom);
                this.whoDetailCharts.detailGenderChart.setOption({
                    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
                    color: ['#3b82f6', '#ec4899'],
                    series: [{ type: 'pie', radius: ['40%', '65%'], center: ['50%', '55%'], label: { show: true, fontSize: 11, formatter: '{b}\n{d}%' }, data: info.gender }]
                });
            }

            var ageDom = document.getElementById('detailAgeChart');
            if (ageDom) {
                this.whoDetailCharts.detailAgeChart = echarts.init(ageDom);
                this.whoDetailCharts.detailAgeChart.setOption({
                    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
                    grid: { left: 36, right: 10, top: 10, bottom: 24 },
                    xAxis: { type: 'category', data: info.ageGroups.map(function (d) { return d.name; }), axisLabel: { fontSize: 10 } },
                    yAxis: { type: 'value', axisLine: { show: false }, splitLine: { lineStyle: { color: '#f3f4f6' } } },
                    series: [{ type: 'bar', data: info.ageGroups.map(function (d) { return d.value; }), barWidth: 20, itemStyle: { borderRadius: [3, 3, 0, 0], color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#c5285c' }, { offset: 1, color: '#e84670' }]) } }]
                });
            }

            var stageDom = document.getElementById('detailStageChart');
            if (stageDom) {
                this.whoDetailCharts.detailStageChart = echarts.init(stageDom);
                this.whoDetailCharts.detailStageChart.setOption({
                    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
                    grid: { left: 36, right: 10, top: 10, bottom: 24 },
                    xAxis: { type: 'category', data: info.stages.map(function (d) { return d.name; }), axisLabel: { fontSize: 10 } },
                    yAxis: { type: 'value', axisLine: { show: false }, splitLine: { lineStyle: { color: '#f3f4f6' } } },
                    series: [{ type: 'bar', data: info.stages.map(function (d) { return d.value; }), barWidth: 24, itemStyle: { borderRadius: [3, 3, 0, 0], color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#1e293b' }, { offset: 1, color: '#475569' }]) } }]
                });
            }
        },

        /* ===== 搜索增强方法 ===== */
        switchSearchMode: function (mode) {
            this.searchMode = mode;
            this.searchResultsVisible = false;
            this.searchLoading = false;
            this.geneResult = null;
            this.nlAnswer = null;
            this.keywordResults = [];
        },

        filterGeneAutocomplete: function () {
            this.geneAutocompleteVisible = true;
        },

        selectGene: function (gene) {
            this.geneName = gene;
            this.geneAutocompleteVisible = false;
        },

        hideGeneAutocompleteDelayed: function () {
            var self = this;
            setTimeout(function () {
                self.geneAutocompleteVisible = false;
            }, 200);
        },

        performKeywordSearch: function () {
            var self = this;
            this.searchLoading = true;
            this.searchResultsVisible = false;
            setTimeout(function () {
                self.keywordResults = mockGeneResults['EGFR p.L858R'].cases;
                self.searchLoading = false;
                self.searchResultsVisible = true;
                self.searchTriggerId = Date.now();
            }, 800);
        },

        performGeneSearch: function () {
            var self = this;
            if (!this.geneName) {
                this.$message && this.$message.warning('请输入基因名称');
                return;
            }
            this.searchLoading = true;
            this.searchResultsVisible = false;
            this.geneResult = null;
            setTimeout(function () {
                var key = self.geneName + ' ' + self.geneVariant;
                self.geneResult = mockGeneResults[key] || {
                    gene: self.geneName,
                    variant: self.geneVariant || '(全位点)',
                    totalCases: Math.floor(Math.random() * 50) + 10,
                    prevalence: (Math.random() * 20 + 5).toFixed(1) + '%',
                    cases: mockGeneResults['EGFR p.L858R'].cases.slice(0, 3),
                    genderDist: [{ name: '男', value: 30 }, { name: '女', value: 20 }],
                    ageDistribution: [
                        { name: '<40', value: 2 }, { name: '40-49', value: 5 },
                        { name: '50-59', value: 12 }, { name: '60-69', value: 15 },
                        { name: '≥70', value: 6 }
                    ]
                };
                self.searchLoading = false;
                self.searchResultsVisible = true;
                self.searchTriggerId = Date.now();
                self.$nextTick(function () {
                    self.renderGeneCharts();
                });
            }, 1000);
        },

        renderGeneCharts: function () {
            var info = this.geneResult;
            if (!info) return;

            var chartId = 'geneAgeChart_' + this.searchTriggerId;
            var ageDom = document.getElementById(chartId);
            if (ageDom) {
                this.geneCharts.ageChart = echarts.init(ageDom);
                this.geneCharts.ageChart.setOption({
                    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
                    grid: { left: 40, right: 10, top: 10, bottom: 24 },
                    xAxis: { type: 'category', data: info.ageDistribution.map(function (d) { return d.name; }), axisLabel: { fontSize: 10 } },
                    yAxis: { type: 'value', axisLine: { show: false }, splitLine: { lineStyle: { color: '#f3f4f6' } } },
                    series: [{ type: 'bar', data: info.ageDistribution.map(function (d) { return d.value; }), barWidth: 20, itemStyle: { borderRadius: [3, 3, 0, 0], color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#c5285c' }, { offset: 1, color: '#e84670' }]) } }]
                });
            }

            var genderId = 'geneGenderChart_' + this.searchTriggerId;
            var genderDom = document.getElementById(genderId);
            if (genderDom) {
                this.geneCharts.genderChart = echarts.init(genderDom);
                this.geneCharts.genderChart.setOption({
                    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
                    color: ['#3b82f6', '#ec4899'],
                    series: [{ type: 'pie', radius: ['40%', '65%'], center: ['50%', '55%'], label: { show: true, fontSize: 11, formatter: '{b}\n{d}%' }, data: info.genderDist }]
                });
            }
        },

        performNlSearch: function () {
            var self = this;
            if (!this.nlQuery.trim()) return;
            this.searchLoading = true;
            this.searchResultsVisible = false;
            this.nlAnswer = null;
            setTimeout(function () {
                self.nlAnswer = mockNlAnswers[0];
                self.searchLoading = false;
                self.searchResultsVisible = true;
            }, 1500);
        },

        formatAnswer: function (text) {
            if (!text) return '';
            return text
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\n/g, '<br>')
                .replace(/\| (.*) \|/g, '<span class="text-xs text-gray-500">$1</span>');
        },

        /* ===== 病例部位分布 ===== */
        renderBodyPartChart: function () {
            var dom = document.getElementById('bodyPartChart');
            if (!dom) return;
            this.bodyPartChart = echarts.init(dom);
            var self = this;
            var categories = bodyPartData.categories.slice().reverse();
            var values = bodyPartData.values.slice().reverse();

            this.bodyPartChart.setOption({
                tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: '{b}: <b>{c}</b> 例' },
                grid: { left: 60, right: 40, top: 10, bottom: 20 },
                xAxis: { type: 'value', axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: '#f3f4f6' } }, axisLabel: { color: '#9ca3af', fontSize: 11 } },
                yAxis: { type: 'category', data: categories, axisLine: { show: false }, axisTick: { show: false }, axisLabel: { color: '#374151', fontSize: 12 } },
                series: [{
                    type: 'bar', data: values, barWidth: 18,
                    itemStyle: { borderRadius: [0, 4, 4, 0], color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                        { offset: 0, color: '#c5285c' }, { offset: 1, color: '#e84670' }
                    ]) },
                    label: { show: true, position: 'right', color: '#6b7280', fontSize: 11 }
                }]
            });

            this.bodyPartChart.on('mouseover', function (params) {
                if (params.componentType === 'series') {
                    var idx = bodyPartData.categories.length - 1 - params.dataIndex;
                    self.activeBodyPart = bodyPartData.categories[idx];
                }
            });
            this.bodyPartChart.on('mouseout', function () { self.activeBodyPart = ''; });
        },

        /* ===== 组学分布 ===== */
        renderOmicsChart: function () {
            var dom = document.getElementById('omicsChart');
            if (!dom) return;
            this.omicsChart = echarts.init(dom);
            var colors = ['#c5285c', '#1e293b', '#7c3aed', '#059669'];
            this.omicsChart.setOption({
                tooltip: { trigger: 'item', formatter: function (p) { return p.name + '<br/>样本数: <b>' + p.value.toLocaleString() + '</b><br/>占比: <b>' + p.percent + '%</b>'; } },
                legend: { orient: 'vertical', right: 10, top: 'center', itemWidth: 10, itemHeight: 10, textStyle: { color: '#374151', fontSize: 12 } },
                series: [{
                    type: 'pie', radius: ['45%', '70%'], center: ['38%', '50%'], avoidLabelOverlap: false, color: colors,
                    label: {
                        show: true, position: 'center',
                        formatter: function () { var total = 0; omicsData.forEach(function (d) { total += d.value; }); return '{total|' + total.toLocaleString() + '}\n{label|总样本数}'; },
                        rich: { total: { fontSize: 22, fontWeight: 700, color: '#1f2937', lineHeight: 30 }, label: { fontSize: 12, color: '#9ca3af', lineHeight: 20 } }
                    },
                    labelLine: { show: false },
                    data: omicsData.map(function (d, i) { return { name: d.name, value: d.value, itemStyle: { color: colors[i] } }; })
                }]
            });
        },

        /* ===== WHO 树形图 ===== */
        renderWhoChart: function () {
            var dom = document.getElementById('whoChart');
            if (!dom) return;
            this.whoChart = echarts.init(dom);
            var self = this;
            var colorPalette = ['#c5285c', '#e84670', '#d58591', '#1e293b', '#475569', '#7c3aed', '#059669'];

            function assignColors(nodes, depth) {
                nodes.forEach(function (node, idx) {
                    node.itemStyle = { color: colorPalette[idx % colorPalette.length], borderColor: '#fff', borderWidth: depth === 0 ? 3 : 1 };
                    if (node.children) {
                        node.children.forEach(function (child, ci) {
                            child.itemStyle = { color: colorPalette[idx % colorPalette.length], borderColor: '#fff', borderWidth: 1, opacity: 0.8 - ci * 0.15 };
                            if (child.children) assignColors(child.children, depth + 1);
                        });
                    }
                });
            }
            assignColors(whoDiseaseData.children, 0);

            this.whoChart.setOption({
                tooltip: {
                    trigger: 'item', triggerOn: 'mousemove',
                    formatter: function (p) { var path = []; var info = p.treePathInfo; if (info) info.forEach(function (n) { if (n.name) path.push(n.name); }); return path.join(' > ') + '<br/>病例数: <b>' + (p.value || '-') + '</b>'; }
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

            this.whoChart.on('click', function (params) {
                if (params.data && params.data.value) {
                    var name = params.name;
                    var parentName = '';
                    if (params.treePathInfo && params.treePathInfo.length >= 2) parentName = params.treePathInfo[1].name;
                    if (whoDetailData[name]) {
                        self.openWhoDetail(name);
                    } else if (whoDetailData[parentName]) {
                        self.openWhoDetail(parentName);
                    } else {
                        self.whoDetailName = name;
                        self.whoDetailInfo = defaultDetail;
                        self.whoDetailVisible = true;
                        self.$nextTick(function () { self.renderDetailCharts(); if (self.whoChart) self.whoChart.resize(); });
                    }
                }
            });
        },

        // ===== 导航栏组件事件处理 =====
        handleNavbarNavigate: function (payload) {
            // payload: { module: 'workbench' | 'exploration' | ... , sub: 'dataset-list' | ... }
            console.log('Navigate to:', payload.module, payload.sub);
            // 后续对接路由时在此实现跳转逻辑
        },
        handleUserCommand: function (command) {
            if (command === 'profile') {
                console.log('Open personal settings');
            } else if (command === 'workbench') {
                this.switchView('personal');
            } else if (command === 'logout') {
                console.log('Logout');
            }
        }
    }
});
