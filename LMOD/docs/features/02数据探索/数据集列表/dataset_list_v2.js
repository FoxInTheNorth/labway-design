/**
 * 数据集列表页 v2 - Vue 实例
 * 定位：数据探查，帮助用户快速浏览和定位可用数据集
 * 三级权限：public / restricted（需审批）/ private
 */
new Vue({
    el: '#app',
    data: function () {
        return {
            datasets: [],

            // 搜索与筛选
            searchKeyword: '',
            filterPermission: '',
            filterSource: '',
            filterDepartment: '',

            // 选项
            permissionOptions: PERMISSION_OPTIONS_V2,
            sourceOptions: SOURCE_OPTIONS_V2,
            departmentOptions: DEPARTMENT_OPTIONS_V2,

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
                return ds.permission === 'public';
            }).length;
        },
        restrictedCount: function () {
            return this.datasets.filter(function (ds) {
                return ds.permission === 'restricted';
            }).length;
        },
        privateCount: function () {
            return this.datasets.filter(function (ds) {
                return ds.permission === 'private';
            }).length;
        },
        favoritedCount: function () {
            return this.datasets.filter(function (ds) {
                return ds.favorited;
            }).length;
        },
        accessibleCount: function () {
            return this.publicCount + this.privateCount;
        },

        // 筛选后数据
        filteredDatasets: function () {
            var self = this;
            var result = this.datasets;

            // Tab 分类
            if (this.activeTab === 'favorited') {
                result = result.filter(function (ds) { return ds.favorited; });
            } else if (this.activeTab === 'accessible') {
                result = result.filter(function (ds) {
                    return ds.permission === 'public' || ds.permission === 'private';
                });
            } else if (this.activeTab === 'restricted') {
                result = result.filter(function (ds) { return ds.permission === 'restricted'; });
            }

            // 搜索
            if (this.searchKeyword) {
                var keyword = this.searchKeyword.toLowerCase();
                result = result.filter(function (ds) {
                    var text = (ds.name + ds.description + ds.department + ds.creator +
                        (ds.tags ? ds.tags.join(' ') : '')).toLowerCase();
                    return text.indexOf(keyword) !== -1;
                });
            }

            // 权限筛选
            if (this.filterPermission) {
                result = result.filter(function (ds) {
                    return ds.permission === self.filterPermission;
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

        paginatedDatasets: function () {
            var start = (this.currentPage - 1) * this.pageSize;
            return this.filteredDatasets.slice(start, start + this.pageSize);
        },

        hasActiveFilters: function () {
            return this.searchKeyword || this.filterPermission || this.filterSource || this.filterDepartment;
        }
    },

    watch: {
        filteredDatasets: function () {
            if (this.currentPage > 1) {
                this.currentPage = 1;
            }
        }
    },

    methods: {
        // 初始化
        initDatasets: function () {
            this.datasets = MOCK_DATASETS_V2.map(function (ds) {
                return Object.assign({}, ds);
            });
        },

        // 搜索
        handleSearch: function () {
            this.currentPage = 1;
        },

        // 筛选
        handleFilter: function () {
            this.currentPage = 1;
        },

        // 重置
        resetFilters: function () {
            this.searchKeyword = '';
            this.filterPermission = '';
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
        handlePageChange: function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },

        handleSizeChange: function () {
            this.currentPage = 1;
        },

        // 收藏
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

        // 卡片点击
        handleCardClick: function (ds) {
            if (ds.permission === 'restricted') {
                this.openDetail(ds);
            } else {
                this.browseData(ds);
            }
        },

        // 浏览数据
        browseData: function (ds) {
            this.$message({
                message: '即将进入 "' + ds.name + '" 的数据浏览页',
                type: 'info',
                duration: 2000
            });
            this.moreMenuId = null;
        },

        // 打开详情
        openDetail: function (ds) {
            this.detailDataset = ds;
            this.detailDrawerVisible = true;
            this.moreMenuId = null;
        },

        // 关闭详情
        closeDetailDrawer: function (done) {
            this.detailDataset = null;
            done();
        },

        closeDetailDrawerDirect: function () {
            this.detailDrawerVisible = false;
            this.detailDataset = null;
        },

        // 导出
        exportDataset: function (ds) {
            if (ds.permission === 'restricted') {
                this.$message.warning('您没有该数据集的访问权限，请先申请');
            } else {
                this.$message.success('正在导出 "' + ds.name + '"...');
            }
            this.moreMenuId = null;
        },

        // 删除
        deleteDataset: function (ds) {
            var self = this;
            this.$confirm(
                '确定要删除数据集"' + ds.name + '"吗？此操作不可恢复。',
                '删除确认',
                { confirmButtonText: '确认删除', cancelButtonText: '取消', type: 'warning' }
            ).then(function () {
                var idx = self.datasets.findIndex(function (d) { return d.id === ds.id; });
                if (idx !== -1) self.datasets.splice(idx, 1);
                self.$message.success('已删除"' + ds.name + '"');
                self.moreMenuId = null;
            }).catch(function () {
                self.moreMenuId = null;
            });
        },

        // 申请权限
        requestAccess: function (ds) {
            this.$message({
                message: '已向"' + ds.creator + '"发送访问申请，审批通过后将通知您',
                type: 'success',
                duration: 2500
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

        // 权限相关工具方法
        getPermissionLabel: function (perm) {
            var map = { 'public': '公开', 'restricted': '需审批', 'private': '私有' };
            return map[perm] || perm;
        },

        getPermissionIcon: function (perm) {
            var map = { 'public': 'ph ph-eye', 'restricted': 'ph ph-lock-key', 'private': 'ph ph-lock' };
            return map[perm] || 'ph ph-question';
        },

        getCardClass: function (ds) {
            return 'permission-' + ds.permission;
        },

        getCompletenessColor: function (value) {
            if (value >= 85) return '#10b981';
            if (value >= 70) return '#f59e0b';
            return '#ef4444';
        },

        // 导航栏
        handleNavbarNavigate: function (info) {
            this.$message({
                message: '导航到: ' + info.module + (info.sub ? ' / ' + info.sub : ''),
                type: 'info',
                duration: 1500
            });
        },

        handleUserCommand: function () { }
    },

    created: function () {
        this.initDatasets();
    },

    mounted: function () {
        var self = this;
        document.addEventListener('click', function () {
            self.moreMenuId = null;
        });
    }
});