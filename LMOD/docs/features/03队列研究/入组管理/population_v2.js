new Vue({
    el: '#app',
    data: {
        /* ---- 视图控制 ---- */
        currentView: 'list',

        /* ---- 队列上下文 ---- */
        cohort: currentCohort,

        /* ---- 患者列表 ---- */
        patients: mockPatients,
        statusFilter: '',
        searchKeyword: '',
        selectedRows: [],
        patientStatuses: patientStatuses,

        /* ---- 分组 ---- */
        groups: mockGroups,
        selectedGroupId: 1,

        /* ---- 审核弹窗 ---- */
        reviewDialogVisible: false,
        currentReviewPatient: null,
        criteriaMatch: mockCriteriaMatch,
        excludeReasons: excludeReasons,
        excludeForm: { reason: '', note: '' },

        /* ---- 批量操作 ---- */
        batchActionVisible: false,
        batchAction: '',

        /* ---- V2: 分组方式选择 ---- */
        groupModeDialogVisible: false,
        groupMode: '',

        /* ---- V2: 自定义创建组向导 ---- */
        customGroupDialogVisible: false,
        customStep: 1,
        customForm: {
            name: '',
            parentId: '',
            description: '',
            patientIds: []
        },
        patientPickSearch: '',

        /* ---- V2: 自动分组 ---- */
        autoGroupDialogVisible: false,
        autoFormField: '',
        autoFormAgeBins: [],
        autoGroupPreview: [],
        autoGroupColors: ['#c5285c', '#1e293b', '#175cd3', '#027a48', '#b54708', '#6b21a8', '#0e7490', '#b45309'],

        /* ---- V2: 分布对比 ---- */
        distDimension: 'age',
        distGroupA: '',
        distGroupB: '',
        chartType: 'pie',
        distExcludedPatients: [],
        excludePanelVisible: false,
        dimensionOptions: dimensionOptions,
        groupableFields: groupableFields,

        /* ---- V2: 图表实例引用 ---- */
        chartAInstance: null,
        chartBInstance: null,

        /* ---- V2: 统计数据 ---- */
        statsA: { mean: '-', median: '-', std: '-' },
        statsB: { mean: '-', median: '-', std: '-' },

        /* ---- V2: 分组ID计数器 ---- */
        nextGroupId: 100
    },

    computed: {
        filteredPatients: function () {
            var list = this.patients;
            if (this.statusFilter) {
                list = list.filter(function (p) { return p.status === this.statusFilter; }.bind(this));
            }
            if (this.searchKeyword) {
                var kw = this.searchKeyword.toLowerCase();
                list = list.filter(function (p) {
                    return p.id.toLowerCase().indexOf(kw) !== -1 ||
                        p.name.toLowerCase().indexOf(kw) !== -1;
                });
            }
            return list;
        },

        statusCounts: function () {
            var counts = { all: this.patients.length };
            this.patientStatuses.forEach(function (s) {
                counts[s.value] = this.patients.filter(function (p) { return p.status === s.value; }).length;
            }.bind(this));
            return counts;
        },

        selectedCount: function () {
            return this.selectedRows.length;
        },

        /* ---- V2: 分组选项（扁平化，用于下拉选择） ---- */
        flatGroupOptions: function () {
            var result = [];
            this.flattenGroups(this.groups, '', result);
            return result;
        },

        /* ---- V2: 当前选中分组的患者列表（分组树联动） ---- */
        selectedGroupPatients: function () {
            return this.getPatientsByGroupId(this.selectedGroupId);
        },

        /* ---- V2: 未分组患者列表（用于自定义分组 Step 2） ---- */
        filteredUnassignedPatients: function () {
            var list = this.patients.filter(function (p) {
                return p.group === '-';
            });
            if (this.patientPickSearch) {
                var kw = this.patientPickSearch.toLowerCase();
                list = list.filter(function (p) {
                    return p.id.toLowerCase().indexOf(kw) !== -1 ||
                        p.name.toLowerCase().indexOf(kw) !== -1;
                });
            }
            return list;
        }
    },

    watch: {
        /* ---- V2: 监听分布对比控件变化，自动重绘图表 ---- */
        distDimension: function () {
            this.updateDistributionCharts();
        },
        distGroupA: function () {
            this.updateDistributionCharts();
        },
        distGroupB: function () {
            this.updateDistributionCharts();
        },
        chartType: function () {
            this.updateDistributionCharts();
        },

        /* ---- V2: 监听自动分组字段变化 ---- */
        autoFormAgeBins: {
            handler: function () {
                this.computeAutoGroupPreview();
            },
            deep: true
        }
    },

    mounted: function () {
        /* V2: 窗口大小变化时重绘图表 */
        var self = this;
        window.addEventListener('resize', function () {
            if (self.chartAInstance) self.chartAInstance.resize();
            if (self.chartBInstance) self.chartBInstance.resize();
        });
    },

    methods: {
        /* ===== V1: 列表操作 ===== */
        toggleSelectAll: function (e) {
            if (e.target.checked) {
                this.selectedRows = this.filteredPatients.map(function (p) { return p.id; });
            } else {
                this.selectedRows = [];
            }
        },
        toggleSelectRow: function (patientId) {
            var idx = this.selectedRows.indexOf(patientId);
            if (idx === -1) {
                this.selectedRows.push(patientId);
            } else {
                this.selectedRows.splice(idx, 1);
            }
        },
        isSelected: function (patientId) {
            return this.selectedRows.indexOf(patientId) !== -1;
        },

        /* ===== V1: 审核 ===== */
        openReview: function (patient) {
            this.currentReviewPatient = patient;
            this.excludeForm = { reason: '', note: '' };
            this.reviewDialogVisible = true;
        },
        approvePatient: function () {
            if (this.currentReviewPatient) {
                this.currentReviewPatient.status = 'enrolled';
                this.currentReviewPatient.statusText = '已入组';
                this.currentReviewPatient.reviewer = '张医生';
                this.currentReviewPatient.group = 'A-实验组';
            }
            this.reviewDialogVisible = false;
            this.$message.success('患者已通过入组审核');
        },
        excludePatient: function () {
            if (!this.excludeForm.reason) {
                this.$message.warning('请选择排除原因');
                return;
            }
            if (this.currentReviewPatient) {
                var reasonLabel = '';
                this.excludeReasons.forEach(function (r) {
                    if (r.value === this.excludeForm.reason) reasonLabel = r.label;
                }.bind(this));
                this.currentReviewPatient.status = 'failed';
                this.currentReviewPatient.statusText = '筛查失败';
                this.currentReviewPatient.excludeReason = reasonLabel;
                this.currentReviewPatient.reviewer = '张医生';
            }
            this.reviewDialogVisible = false;
            this.$message.success('患者已排除');
        },

        /* ===== V1: 批量操作 ===== */
        batchApprove: function () {
            var self = this;
            var count = 0;
            this.patients.forEach(function (p) {
                if (self.selectedRows.indexOf(p.id) !== -1 && p.status === 'pending') {
                    p.status = 'enrolled';
                    p.statusText = '已入组';
                    p.reviewer = '张医生';
                    p.group = 'A-实验组';
                    count++;
                }
            });
            this.selectedRows = [];
            this.$message.success('已批量通过 ' + count + ' 名患者');
        },
        batchExclude: function () {
            this.batchAction = 'exclude';
            this.batchActionVisible = true;
        },
        confirmBatchExclude: function () {
            var self = this;
            var count = 0;
            this.patients.forEach(function (p) {
                if (self.selectedRows.indexOf(p.id) !== -1 && p.status === 'pending') {
                    p.status = 'failed';
                    p.statusText = '筛查失败';
                    p.excludeReason = '研究者判断';
                    p.reviewer = '张医生';
                    count++;
                }
            });
            this.selectedRows = [];
            this.batchActionVisible = false;
            this.$message.success('已批量排除 ' + count + ' 名患者');
        },

        /* ===== V1: 分组 ===== */
        selectGroup: function (groupId) {
            this.selectedGroupId = groupId;
        },

        /* ===== V1: 工具 ===== */
        getStatusStyle: function (status) {
            var found = this.patientStatuses.find(function (s) { return s.value === status; });
            return found ? { color: found.color, background: found.bg } : {};
        },

        /* ===== V2: 分组类型标签样式 ===== */
        getGroupTypeStyle: function (type) {
            return groupTypes[type] || groupTypes.system;
        },

        /* ===== V2: 扁平化分组树 ===== */
        flattenGroups: function (groups, prefix, result) {
            var self = this;
            groups.forEach(function (g) {
                var displayName = prefix ? prefix + ' / ' + g.name : g.name;
                result.push({ id: g.id, name: g.name, displayName: displayName, count: g.count });
                if (g.children && g.children.length > 0) {
                    self.flattenGroups(g.children, displayName, result);
                }
            });
        },

        /* ===== V2: 递归查找分组 ===== */
        findGroupById: function (groups, id) {
            var self = this;
            var found = null;
            groups.forEach(function (g) {
                if (g.id === id) {
                    found = g;
                } else if (!found && g.children && g.children.length > 0) {
                    found = self.findGroupById(g.children, id);
                }
            });
            return found;
        },

        /* ===== V2: 获取分组名称 ===== */
        getGroupNameById: function (id) {
            var group = this.findGroupById(this.groups, id);
            return group ? group.name : '-';
        },

        /* ===== V2: 获取分组患者数 ===== */
        getGroupPatientCount: function (id) {
            var group = this.findGroupById(this.groups, id);
            return group ? group.count : 0;
        },

        /* ===== V2: 获取分组下的患者列表 ===== */
        getPatientsByGroupId: function (id) {
            var group = this.findGroupById(this.groups, id);
            if (!group) return [];

            /* 递归收集分组名称 */
            var groupNames = [];
            this.collectGroupNames(group, groupNames);

            var self = this;
            return this.patients.filter(function (p) {
                /* 如果是"全部患者"根节点，返回所有 */
                if (id === 1) return true;
                /* 按分组名匹配 */
                return groupNames.indexOf(p.group) !== -1;
            });
        },

        /* V2: 递归收集分组名称 */
        collectGroupNames: function (group, names) {
            var self = this;
            names.push(group.name);
            if (group.children && group.children.length > 0) {
                group.children.forEach(function (child) {
                    self.collectGroupNames(child, names);
                });
            }
        },

        /* ===== V2: 分组方式选择弹窗 ===== */
        openGroupModeSelector: function () {
            this.groupMode = '';
            this.groupModeDialogVisible = true;
        },

        confirmGroupMode: function () {
            if (!this.groupMode) {
                this.$message.warning('请选择分组方式');
                return;
            }
            this.groupModeDialogVisible = false;

            if (this.groupMode === 'custom') {
                this.openCustomGroupWizard();
            } else {
                this.openAutoGroupDialog();
            }
        },

        /* ===== V2: 自定义创建组向导 ===== */
        openCustomGroupWizard: function () {
            this.customStep = 1;
            this.customForm = { name: '', parentId: '', description: '', patientIds: [] };
            this.patientPickSearch = '';
            this.customGroupDialogVisible = true;
        },

        goToCustomStep2: function () {
            if (!this.customForm.name) {
                this.$message.warning('请输入分组名称');
                return;
            }
            this.customStep = 2;
        },

        toggleCustomPatient: function (patientId) {
            var idx = this.customForm.patientIds.indexOf(patientId);
            if (idx === -1) {
                this.customForm.patientIds.push(patientId);
            } else {
                this.customForm.patientIds.splice(idx, 1);
            }
        },

        confirmCustomGroup: function () {
            var self = this;
            var parentId = this.customForm.parentId || 1;
            var parentGroup = this.findGroupById(this.groups, parentId);
            if (!parentGroup) {
                this.$message.error('父级分组不存在');
                return;
            }

            /* 创建新分组节点 */
            var newGroup = {
                id: this.nextGroupId++,
                name: this.customForm.name,
                count: this.customForm.patientIds.length,
                type: 'custom',
                children: []
            };

            if (!parentGroup.children) parentGroup.children = [];
            parentGroup.children.push(newGroup);

            /* 更新患者分组 */
            this.customForm.patientIds.forEach(function (pid) {
                var patient = self.patients.find(function (p) { return p.id === pid; });
                if (patient) {
                    patient.group = self.customForm.name;
                }
            });

            /* 更新父分组计数 */
            this.refreshGroupCounts(this.groups);

            this.customGroupDialogVisible = false;
            this.$message.success('分组「' + this.customForm.name + '」创建成功，已分配 ' + this.customForm.patientIds.length + ' 名患者');
        },

        /* ===== V2: 按字段自动分组 ===== */
        openAutoGroupDialog: function () {
            this.autoFormField = '';
            this.autoFormAgeBins = [];
            this.autoGroupPreview = [];
            this.autoGroupDialogVisible = true;
        },

        onAutoFieldChange: function (fieldValue) {
            var self = this;
            var field = this.groupableFields.find(function (f) { return f.value === fieldValue; });
            if (!field) return;

            if (field.type === 'numeric' && fieldValue === 'age') {
                /* 初始化年龄区间 */
                this.autoFormAgeBins = field.defaultBins.map(function (b) {
                    return { name: b.name, min: b.min, max: b.max };
                });
            }

            this.computeAutoGroupPreview();
        },

        addAgeBin: function () {
            this.autoFormAgeBins.push({ name: '', min: 0, max: 100 });
        },

        computeAutoGroupPreview: function () {
            var self = this;
            var field = this.groupableFields.find(function (f) { return f.value === self.autoFormField; });
            if (!field) {
                this.autoGroupPreview = [];
                return;
            }

            if (field.type === 'categorical') {
                /* 分类型字段：按预定义 filter 分组 */
                this.autoGroupPreview = field.groups.map(function (g) {
                    return {
                        name: g.name,
                        count: self.patients.filter(g.filter).length
                    };
                });
            } else if (field.type === 'numeric' && this.autoFormField === 'age') {
                /* 数值型字段：按配置的区间分组 */
                this.autoGroupPreview = this.autoFormAgeBins.map(function (bin) {
                    var name = bin.name || (bin.min + '-' + bin.max + '岁');
                    var count = self.patients.filter(function (p) {
                        return p.age >= bin.min && p.age <= bin.max;
                    }).length;
                    return { name: name, count: count };
                });
            }
        },

        confirmAutoGroup: function () {
            var self = this;
            if (!this.autoFormField || this.autoGroupPreview.length === 0) {
                this.$message.warning('请配置分组字段');
                return;
            }

            var field = this.groupableFields.find(function (f) { return f.value === self.autoFormField; });
            var parentGroupName = field.label + '分组';

            /* 创建父节点 */
            var parentNode = {
                id: this.nextGroupId++,
                name: parentGroupName,
                count: this.patients.length,
                type: 'auto',
                children: []
            };

            /* 创建子节点 */
            this.autoGroupPreview.forEach(function (preview, idx) {
                var childNode = {
                    id: self.nextGroupId++,
                    name: preview.name,
                    count: preview.count,
                    type: 'auto',
                    children: []
                };
                parentNode.children.push(childNode);
            });

            /* 挂到"全部患者"下 */
            var rootGroup = this.groups[0];
            if (!rootGroup.children) rootGroup.children = [];
            rootGroup.children.push(parentNode);

            /* 更新患者分组 */
            this.patients.forEach(function (patient) {
                var matchedName = '';

                if (field.type === 'categorical') {
                    field.groups.forEach(function (g) {
                        if (g.filter(patient)) {
                            matchedName = g.name;
                        }
                    });
                } else if (self.autoFormField === 'age') {
                    self.autoFormAgeBins.forEach(function (bin) {
                        if (patient.age >= bin.min && patient.age <= bin.max) {
                            matchedName = bin.name || (bin.min + '-' + bin.max + '岁');
                        }
                    });
                }

                if (matchedName) {
                    patient.group = matchedName;
                }
            });

            /* 刷新计数 */
            this.refreshGroupCounts(this.groups);

            this.autoGroupDialogVisible = false;
            this.$message.success('「' + parentGroupName + '」创建完成，共 ' + this.autoGroupPreview.length + ' 个子分组');
        },

        /* ===== V2: 递归刷新分组计数 ===== */
        refreshGroupCounts: function (groups) {
            var self = this;
            groups.forEach(function (g) {
                if (g.children && g.children.length > 0) {
                    self.refreshGroupCounts(g.children);
                    /* 父节点计数 = 所有子节点计数之和 */
                    g.count = g.children.reduce(function (sum, child) { return sum + child.count; }, 0);
                } else {
                    /* 叶子节点：按分组名统计患者数 */
                    g.count = self.patients.filter(function (p) { return p.group === g.name; }).length;
                }
            });
        },

        /* ================================================================
         * V2: 分组分布对比 - ECharts 图表渲染
         * ================================================================ */

        /* ===== V2: 排除患者操作 ===== */
        toggleExcludePatient: function (patientId) {
            var idx = this.distExcludedPatients.indexOf(patientId);
            if (idx === -1) {
                this.distExcludedPatients.push(patientId);
            } else {
                this.distExcludedPatients.splice(idx, 1);
            }
            this.updateDistributionCharts();
        },

        getCombinedPatientsForExclude: function () {
            var patientsA = this.getPatientsByGroupId(this.distGroupA);
            var patientsB = this.getPatientsByGroupId(this.distGroupB);
            var combined = patientsA.concat(patientsB);
            /* 去重 */
            var seen = {};
            var result = [];
            combined.forEach(function (p) {
                if (!seen[p.id]) {
                    seen[p.id] = true;
                    result.push(p);
                }
            });
            return result;
        },

        getFilteredPatientsForChart: function (groupId) {
            var self = this;
            var patients = this.getPatientsByGroupId(groupId);
            if (this.distExcludedPatients.length === 0) return patients;
            return patients.filter(function (p) {
                return self.distExcludedPatients.indexOf(p.id) === -1;
            });
        },

        updateDistributionCharts: function () {
            var self = this;

            this.$nextTick(function () {
                if (!self.distGroupA || !self.distGroupB) {
                    self.destroyCharts();
                    return;
                }

                var patientsA = self.getFilteredPatientsForChart(self.distGroupA);
                var patientsB = self.getFilteredPatientsForChart(self.distGroupB);
                var dimension = self.dimensionOptions.find(function (d) { return d.value === self.distDimension; });

                if (!dimension) return;

                self.renderChart('chartA', patientsA, dimension, chartColors.groupA, 'A');
                self.renderChart('chartB', patientsB, dimension, chartColors.groupB, 'B');

                /* 更新统计摘要 */
                if (self.distDimension === 'age') {
                    self.statsA = self.calcStats(patientsA.map(function (p) { return p.age; }));
                    self.statsB = self.calcStats(patientsB.map(function (p) { return p.age; }));
                }
            });
        },

        renderChart: function (containerId, patients, dimension, colorScheme, label) {
            var container = document.getElementById(containerId);
            if (!container) return;

            var chart = echarts.init(container);
            if (containerId === 'chartA') {
                this.chartAInstance = chart;
            } else {
                this.chartBInstance = chart;
            }

            var option = null;

            if (this.chartType === 'pie') {
                option = this.buildPieOption(patients, dimension, colorScheme);
            } else if (this.chartType === 'bar') {
                option = this.buildBarOption(patients, dimension, colorScheme);
            } else if (this.chartType === 'line') {
                option = this.buildLineOption(patients, dimension, colorScheme);
            }

            if (option) {
                chart.setOption(option, true);
            }
        },

        /* ===== 饼图配置 ===== */
        buildPieOption: function (patients, dimension, colorScheme) {
            var data = this.getDistributionData(patients, dimension);
            var self = this;

            return {
                tooltip: {
                    trigger: 'item',
                    formatter: '{b}: {c}人 ({d}%)'
                },
                legend: {
                    orient: 'horizontal',
                    bottom: 0,
                    itemWidth: 10,
                    itemHeight: 10,
                    textStyle: { fontSize: 11, color: '#6b7280' }
                },
                series: [{
                    type: 'pie',
                    radius: ['40%', '70%'],
                    center: ['50%', '45%'],
                    avoidLabelOverlap: true,
                    itemStyle: {
                        borderRadius: 6,
                        borderColor: '#fff',
                        borderWidth: 2
                    },
                    label: {
                        show: true,
                        formatter: '{b}\n{d}%',
                        fontSize: 11
                    },
                    data: data.map(function (item, idx) {
                        return {
                            name: item.name,
                            value: item.value,
                            itemStyle: { color: colorScheme.palette[idx % colorScheme.palette.length] }
                        };
                    })
                }]
            };
        },

        /* ===== 柱状图配置 ===== */
        buildBarOption: function (patients, dimension, colorScheme) {
            var data = this.getDistributionData(patients, dimension);

            return {
                tooltip: {
                    trigger: 'axis',
                    axisPointer: { type: 'shadow' }
                },
                grid: {
                    left: 50,
                    right: 20,
                    top: 20,
                    bottom: 40
                },
                xAxis: {
                    type: 'category',
                    data: data.map(function (d) { return d.name; }),
                    axisLabel: { fontSize: 11, color: '#6b7280', rotate: data.length > 5 ? 30 : 0 },
                    axisLine: { lineStyle: { color: '#e5e7eb' } }
                },
                yAxis: {
                    type: 'value',
                    axisLabel: { fontSize: 11, color: '#9ca3af' },
                    splitLine: { lineStyle: { color: '#f3f4f6' } }
                },
                series: [{
                    type: 'bar',
                    data: data.map(function (d) { return d.value; }),
                    barWidth: '50%',
                    itemStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: colorScheme.gradient[0] },
                            { offset: 1, color: colorScheme.gradient[1] }
                        ]),
                        borderRadius: [4, 4, 0, 0]
                    },
                    label: {
                        show: true,
                        position: 'top',
                        fontSize: 11,
                        color: '#6b7280'
                    }
                }]
            };
        },

        /* ===== 分布图/折线图配置 ===== */
        buildLineOption: function (patients, dimension, colorScheme) {
            var data;

            if (dimension.type === 'numeric') {
                /* 数值型：使用 KDE */
                var values = patients.map(function (p) { return p[dimension.value]; });
                data = this.computeKDE(values);
            } else {
                /* 分类型：平滑折线 */
                data = this.getDistributionData(patients, dimension);
            }

            return {
                tooltip: {
                    trigger: 'axis'
                },
                grid: {
                    left: 50,
                    right: 20,
                    top: 20,
                    bottom: 40
                },
                xAxis: {
                    type: 'category',
                    data: data.map(function (d) { return d.name; }),
                    axisLabel: { fontSize: 11, color: '#6b7280' },
                    axisLine: { lineStyle: { color: '#e5e7eb' } }
                },
                yAxis: {
                    type: 'value',
                    axisLabel: { fontSize: 11, color: '#9ca3af' },
                    splitLine: { lineStyle: { color: '#f3f4f6' } }
                },
                series: [{
                    type: 'line',
                    data: data.map(function (d) { return d.value; }),
                    smooth: true,
                    symbol: 'circle',
                    symbolSize: 6,
                    lineStyle: { width: 2.5, color: colorScheme.primary },
                    itemStyle: { color: colorScheme.primary },
                    areaStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: colorScheme.primary.replace(')', ', 0.25)').replace('rgb', 'rgba') },
                            { offset: 1, color: colorScheme.primary.replace(')', ', 0.03)').replace('rgb', 'rgba') }
                        ])
                    }
                }]
            };
        },

        /* ===== 获取分布数据（分类型字段） ===== */
        getDistributionData: function (patients, dimension) {
            var field = dimension.value;
            var counts = {};

            patients.forEach(function (p) {
                var key;
                if (field === 'gender') {
                    key = p.gender;
                } else if (field === 'diagnosis') {
                    /* 按分期归类 */
                    if (p.diagnosis.indexOf('IIIB') !== -1) key = 'IIIB期';
                    else if (p.diagnosis.indexOf('IV') !== -1) key = 'IV期';
                    else key = '其他';
                } else if (field === 'ecog') {
                    key = 'ECOG ' + p.ecog;
                } else if (field === 'status') {
                    var found = patientStatuses.find(function (s) { return s.value === p.status; });
                    key = found ? found.label : p.status;
                } else if (field === 'age') {
                    /* 年龄分桶 */
                    var age = p.age;
                    if (age <= 40) key = '≤40岁';
                    else if (age <= 50) key = '41-50岁';
                    else if (age <= 60) key = '51-60岁';
                    else if (age <= 70) key = '61-70岁';
                    else key = '>70岁';
                } else {
                    key = p[field] || '未知';
                }

                if (!counts[key]) counts[key] = 0;
                counts[key]++;
            });

            /* 转为数组并排序 */
            var result = [];
            for (var k in counts) {
                if (counts.hasOwnProperty(k)) {
                    result.push({ name: k, value: counts[k] });
                }
            }

            /* 年龄排序 */
            if (field === 'age') {
                var order = ['≤40岁', '41-50岁', '51-60岁', '61-70岁', '>70岁'];
                result.sort(function (a, b) {
                    return order.indexOf(a.name) - order.indexOf(b.name);
                });
            }

            return result;
        },

        /* ===== 核密度估计（KDE） ===== */
        computeKDE: function (values) {
            if (!values || values.length === 0) return [];

            var min = Math.min.apply(null, values);
            var max = Math.max.apply(null, values);
            var range = max - min;
            if (range === 0) range = 1;

            /* 带宽 = Silverman's rule of thumb */
            var std = this.calcStd(values);
            var bandwidth = 1.06 * std * Math.pow(values.length, -0.2);
            if (bandwidth <= 0) bandwidth = range / 5;

            /* 采样点 */
            var nPoints = 50;
            var step = (range + 2 * bandwidth) / nPoints;
            var start = min - bandwidth;
            var points = [];

            for (var i = 0; i <= nPoints; i++) {
                var x = start + i * step;
                var density = 0;

                /* 高斯核 */
                for (var j = 0; j < values.length; j++) {
                    var u = (x - values[j]) / bandwidth;
                    density += Math.exp(-0.5 * u * u) / Math.sqrt(2 * Math.PI);
                }
                density /= (values.length * bandwidth);

                points.push({
                    name: Math.round(x) + '岁',
                    value: Math.round(density * 10000) / 100
                });
            }

            return points;
        },

        /* ===== 统计计算 ===== */
        calcStats: function (values) {
            if (!values || values.length === 0) {
                return { mean: '-', median: '-', std: '-' };
            }
            return {
                mean: this.calcMean(values).toFixed(1),
                median: this.calcMedian(values).toFixed(1),
                std: this.calcStd(values).toFixed(1)
            };
        },

        calcMean: function (values) {
            if (!values || values.length === 0) return 0;
            var sum = 0;
            values.forEach(function (v) { sum += v; });
            return sum / values.length;
        },

        calcMedian: function (values) {
            if (!values || values.length === 0) return 0;
            var sorted = values.slice().sort(function (a, b) { return a - b; });
            var mid = Math.floor(sorted.length / 2);
            if (sorted.length % 2 === 0) {
                return (sorted[mid - 1] + sorted[mid]) / 2;
            }
            return sorted[mid];
        },

        calcStd: function (values) {
            if (!values || values.length < 2) return 0;
            var mean = this.calcMean(values);
            var sumSqDiff = 0;
            values.forEach(function (v) {
                sumSqDiff += (v - mean) * (v - mean);
            });
            return Math.sqrt(sumSqDiff / (values.length - 1));
        },

        /* ===== 图表销毁 ===== */
        destroyCharts: function () {
            if (this.chartAInstance) {
                this.chartAInstance.dispose();
                this.chartAInstance = null;
            }
            if (this.chartBInstance) {
                this.chartBInstance.dispose();
                this.chartBInstance = null;
            }
        }
    }
});