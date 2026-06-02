/**
 * 数据集列表页 - Vue 实例
 */
new Vue({
    el: '#app',
    data: function () {
        return {
            // 数据
            datasets: [],
            allDatasets: [],

            // 搜索与筛选
            searchKeyword: '',
            filterVisibility: '',
            filterSource: '',
            filterDepartment: '',

            // 选项
            visibilityOptions: VISIBILITY_OPTIONS,
            sourceOptions: SOURCE_OPTIONS,
            departmentOptions: DEPARTMENT_OPTIONS,

            // Tab 分类
            activeTab: 'all',

            // 视图模式
            viewMode: 'card',

            // 分页
            currentPage: 1,
            pageSize: 12,

            // 详情抽屉
            detailDrawerVisible: false,
            detailDataset: null,

            // 更多菜单
            moreMenuId: null,

            // 当前用户
            currentUser: '张研究员'
        };
    },

    computed: {
        // 统计数据
        totalCount: function () {
            return this.datasets.length;
        },
        totalPatients: function () {
            return this.datasets.reduce(function (sum, ds) {
                return sum + ds.patientCount;
            }, 0);
        },
        publicCount: function () {
            return this.datasets.filter(function (ds) {
                return ds.visibility === 'public';
            }).length;
        },
        privateCount: function () {
            return this.datasets.filter(function (ds) {
                return ds.visibility === 'private';
            }).length;
        },
        myCreatedCount: function () {
            var self = this;
            return this.datasets.filter(function (ds) {
                return ds.creator === self.currentUser;
            }).length;
        },
        favoritedCount: function () {
            return this.datasets.filter(function (ds) {
                return ds.favorited;
            }).length;
        },

        // 筛选后数据
        filteredDatasets: function () {
            var self = this;
            var result = this.datasets;

            // Tab 分类筛选
            if (this.activeTab === 'myCreated') {
                result = result.filter(function (ds) {
                    return ds.creator === self.currentUser;
                });
            } else if (this.activeTab === 'favorited') {
                result = result.filter(function (ds) {
                    return ds.favorited;
                });
            } else if (this.activeTab === 'public') {
                result = result.filter(function (ds) {
                    return ds.visibility === 'public';
                });
            } else if (this.activeTab === 'private') {
                result = result.filter(function (ds) {
                    return ds.visibility === 'private';
                });
            }

            // 搜索关键词
            if (this.searchKeyword) {
                var keyword = this.searchKeyword.toLowerCase();
                result = result.filter(function (ds) {
                    var searchText = (ds.name + ds.description + ds.department + ds.creator +
                        (ds.tags ? ds.tags.join(' ') : '')).toLowerCase();
                    return searchText.indexOf(keyword) !== -1;
                });
            }

            // 可见性筛选
            if (this.filterVisibility) {
                result = result.filter(function (ds) {
                    return ds.visibility === self.filterVisibility;
                });
            }

            // 来源筛选
            if (this.filterSource) {
                result = result.filter(function (ds) {
                    return ds.source === self.filterSource;
                });
            }

            // 科室筛选
            if (this.filterDepartment) {
                result = result.filter(function (ds) {
                    return ds.department === self.filterDepartment;
                });
            }

            return result;
        },

        // 分页数据
        paginatedDatasets: function () {
            var start = (this.currentPage - 1) * this.pageSize;
            return this.filteredDatasets.slice(start, start + this.pageSize);
        },

        // 是否有活跃筛选
        hasActiveFilters: function () {
            return this.searchKeyword || this.filterVisibility || this.filterSource || this.filterDepartment;
        }
    },

    watch: {
        filteredDatasets: function () {
            // 当筛选结果变化时，重置到第一页
            if (this.currentPage > 1) {
                this.currentPage = 1;
            }
        }
    },

    methods: {
        // 初始化数据
        initDatasets: function () {
            this.allDatasets = MOCK_DATASETS.map(function (ds) {
                return Object.assign({}, ds);
            });
            this.datasets = this.allDatasets;
        },

        // 搜索
        handleSearch: function () {
            this.currentPage = 1;
        },

        // 筛选
        handleFilter: function () {
            this.currentPage = 1;
        },

        // 重置筛选
        resetFilters: function () {
            this.searchKeyword = '';
            this.filterVisibility = '';
            this.filterSource = '';
            this.filterDepartment = '';
            this.currentPage = 1;
        },

        // Tab 切换
        switchTab: function (tab) {
            this.activeTab = tab;
            this.currentPage = 1;
        },

        // 分页
        handlePageChange: function (page) {
            this.currentPage = page;
            // 滚动到顶部
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },

        handleSizeChange: function (size) {
            this.pageSize = size;
            this.currentPage = 1;
        },

        // 收藏切换
        toggleFavorite: function (ds) {
            ds.favorited = !ds.favorited;
            this.$message({
                message: ds.favorited ? '已收藏"' + ds.name + '"' : '已取消收藏',
                type: 'success',
                duration: 1500
            });
        },

        // 更多菜单
        toggleMoreMenu: function (ds) {
            this.moreMenuId = this.moreMenuId === ds.id ? null : ds.id;
        },

        // 打开详情抽屉
        openDetail: function (ds) {
            this.detailDataset = ds;
            this.detailDrawerVisible = true;
            this.moreMenuId = null;
        },

        // 关闭详情抽屉
        closeDetailDrawer: function (done) {
            this.detailDataset = null;
            done();
        },

        // 查看患者
        viewPatients: function (ds) {
            this.$message({
                message: '即将跳转到 "' + ds.name + '" 的患者列表页',
                type: 'info',
                duration: 2000
            });
        },

        // 编辑数据集
        editDataset: function (ds) {
            this.$message({
                message: '即将编辑 "' + ds.name + '"',
                type: 'info',
                duration: 2000
            });
            this.moreMenuId = null;
        },

        // 导出数据集
        exportDataset: function (ds) {
            this.$message({
                message: '正在导出 "' + ds.name + '"...',
                type: 'success',
                duration: 2000
            });
            this.moreMenuId = null;
        },

        // 删除数据集
        deleteDataset: function (ds) {
            var self = this;
            this.$confirm(
                '确定要删除数据集"' + ds.name + '"吗？此操作不可恢复。',
                '删除确认',
                {
                    confirmButtonText: '确认删除',
                    cancelButtonText: '取消',
                    type: 'warning'
                }
            ).then(function () {
                var idx = self.datasets.findIndex(function (d) { return d.id === ds.id; });
                if (idx !== -1) {
                    self.datasets.splice(idx, 1);
                }
                self.$message.success('已删除"' + ds.name + '"');
                self.moreMenuId = null;
            }).catch(function () {
                self.moreMenuId = null;
            });
        },

        // 申请权限
        requestAccess: function (ds) {
            this.$message({
                message: '已向"' + ds.creator + '"发送权限申请',
                type: 'success',
                duration: 2000
            });
        },

        // 创建数据集
        goCreateDataset: function () {
            this.$message({
                message: '即将跳转到创建数据集页面',
                type: 'info',
                duration: 2000
            });
        },

        // 导航栏事件
        handleNavbarNavigate: function (info) {
            this.$message({
                message: '导航到: ' + info.module + (info.sub ? ' / ' + info.sub : ''),
                type: 'info',
                duration: 1500
            });
        },

        handleUserCommand: function (command) {
            // 用户菜单处理
        },

        // 工具方法
        getCompletenessColor: function (value) {
            if (value >= 85) return '#10b981';
            if (value >= 70) return '#f59e0b';
            return '#ef4444';
        },

        getOpLabel: function (op) {
            var opMap = {
                'equals': '=',
                'contains': '包含',
                'gt': '>',
                'gte': '≥',
                'lt': '<',
                'lte': '≤'
            };
            return opMap[op] || op;
        },

        formatNumber: function (num) {
            return num.toLocaleString();
        }
    },

    created: function () {
        this.initDatasets();
    },

    mounted: function () {
        // 点击空白处关闭更多菜单
        var self = this;
        document.addEventListener('click', function () {
            self.moreMenuId = null;
        });
    }
});