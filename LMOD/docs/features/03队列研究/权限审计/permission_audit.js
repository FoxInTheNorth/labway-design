new Vue({
    el: '#app',
    data: {
        /* ---- 视图控制 ---- */
        currentView: 'matrix', // matrix | audit | lock

        /* ---- 权限矩阵 ---- */
        roles: auditRoles,
        dimensions: permissionDimensions,

        /* ---- 审计日志 ---- */
        auditLogs: mockAuditLogs,
        auditSearch: '',
        auditTypeFilter: '',
        auditUserFilter: '',
        actionTypes: actionTypes,
        sensitivityLevels: sensitivityLevels,
        auditDetailDialogVisible: false,
        currentAuditLog: null,

        /* ---- 锁定历史 ---- */
        lockHistory: mockLockHistory,
        lockDiffDialogVisible: false,
        currentLockCompare: null
    },

    computed: {
        filteredAuditLogs: function () {
            var list = this.auditLogs;
            if (this.auditSearch) {
                var kw = this.auditSearch.toLowerCase();
                list = list.filter(function (log) {
                    return log.user.toLowerCase().indexOf(kw) !== -1 ||
                        log.action.toLowerCase().indexOf(kw) !== -1 ||
                        log.detail.toLowerCase().indexOf(kw) !== -1;
                });
            }
            if (this.auditTypeFilter) {
                list = list.filter(function (log) {
                    return log.actionType === this.auditTypeFilter;
                }.bind(this));
            }
            if (this.auditUserFilter) {
                list = list.filter(function (log) {
                    return log.user === this.auditUserFilter;
                }.bind(this));
            }
            return list;
        },
        auditStats: function () {
            var total = this.auditLogs.length;
            var highSens = this.auditLogs.filter(function (l) {
                return l.sensitivity === 'high' || l.sensitivity === 'critical';
            }).length;
            var criticalSens = this.auditLogs.filter(function (l) {
                return l.sensitivity === 'critical';
            }).length;
            var exports = this.auditLogs.filter(function (l) {
                return l.actionType === 'export';
            }).length;
            return { total: total, highSens: highSens, criticalSens: criticalSens, exports: exports };
        },
        uniqueAuditUsers: function () {
            var users = {};
            this.auditLogs.forEach(function (log) {
                if (log.user !== '系统') {
                    users[log.user] = true;
                }
            });
            return Object.keys(users);
        }
    },

    methods: {
        /* ---- 权限矩阵 ---- */
        hasPermission: function (roleValue, permKey) {
            var role = this.roles.find(function (r) { return r.value === roleValue; });
            return role ? role.permissions[permKey] : false;
        },

        /* ---- 审计日志 ---- */
        getActionIcon: function (type) {
            var icons = {
                config: 'ph-gear',
                enroll: 'ph-user-plus',
                followup: 'ph-clipboard-text',
                data: 'ph-database',
                export: 'ph-download-simple',
                member: 'ph-users',
                lock: 'ph-lock'
            };
            return icons[type] || 'ph-circle';
        },
        getActionColor: function (type) {
            var at = this.actionTypes.find(function (a) { return a.value === type; });
            return at ? at.color : '#667085';
        },
        getSensitivityStyle: function (level) {
            var s = this.sensitivityLevels[level];
            return s ? { color: s.color, background: s.bg } : {};
        },
        showAuditDetail: function (log) {
            this.currentAuditLog = log;
            this.auditDetailDialogVisible = true;
        },

        /* ---- 锁定历史 ---- */
        showLockDiff: function (lock) {
            this.currentLockCompare = lock;
            this.lockDiffDialogVisible = true;
        },

        /* ---- 导出审计日志（模拟） ---- */
        exportAuditLog: function () {
            this.$message.success('审计日志导出任务已提交');
        }
    }
});