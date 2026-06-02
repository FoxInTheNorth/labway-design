new Vue({
    el: '#app',
    data: {
        /* ---- 视图控制 ---- */
        currentView: 'matrix', // matrix | audit | lock

        /* ---- 队列选择 ---- */
        cohorts: auditCohorts,
        selectedCohortId: 1,

        /* ---- 权限矩阵 ---- */
        roles: defaultRoleTemplates,
        dimensions: permissionDimensions,
        overrides: cohortPermissionsOverrides,
        isEditing: false,
        editDraft: null,

        /* ---- 当前用户 ---- */
        currentUser: currentUser,

        /* ---- 确认弹窗 ---- */
        confirmDialogVisible: false,
        pendingChanges: [],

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
        selectedCohort: function () {
            var self = this;
            return this.cohorts.find(function (c) { return c.id === self.selectedCohortId; });
        },
        canEdit: function () {
            if (!this.currentUser || !this.selectedCohort) return false;
            return this.currentUser.cohortIds.indexOf(this.selectedCohortId) !== -1;
        },
        /* 合并全局默认模板 + 队列级覆盖 → 最终权限 */
        resolvedRoles: function () {
            var cohortId = this.selectedCohortId;
            var cohortOverrides = this.overrides[cohortId] || {};
            var cohortName = this.selectedCohort ? this.selectedCohort.name : '';
            var roleOverrides = cohortOverrides[cohortName] || {};

            return this.roles.map(function (template) {
                var finalPerms = Object.assign({}, template.permissions);
                var overridesForRole = roleOverrides[template.value] || {};
                var isOverridden = false;
                Object.keys(overridesForRole).forEach(function (key) {
                    finalPerms[key] = overridesForRole[key];
                    isOverridden = true;
                });
                return {
                    value: template.value,
                    label: template.label,
                    color: template.color,
                    desc: template.desc,
                    permissions: finalPerms,
                    isOverridden: isOverridden,
                    overrides: overridesForRole
                };
            });
        },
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
                if (log.user !== '系统') users[log.user] = true;
            });
            return Object.keys(users);
        }
    },

    methods: {
        /* ---- 权限矩阵 ---- */
        startEdit: function () {
            this.isEditing = true;
            var draft = {};
            this.resolvedRoles.forEach(function (role) {
                draft[role.value] = Object.assign({}, role.permissions);
            });
            this.editDraft = draft;
        },
        cancelEdit: function () {
            this.isEditing = false;
            this.editDraft = null;
        },
        togglePerm: function (roleValue, permKey) {
            if (!this.isEditing || !this.editDraft) return;
            this.editDraft[roleValue][permKey] = !this.editDraft[roleValue][permKey];
        },
        savePermissions: function () {
            var changes = [];
            var self = this;
            var cohortName = this.selectedCohort ? this.selectedCohort.name : '';
            this.resolvedRoles.forEach(function (role) {
                var draftPerms = self.editDraft[role.value];
                Object.keys(draftPerms).forEach(function (key) {
                    if (draftPerms[key] !== role.permissions[key]) {
                        changes.push({
                            role: role.label,
                            dimension: key,
                            from: role.permissions[key],
                            to: draftPerms[key]
                        });
                    }
                });
            });
            if (changes.length === 0) {
                this.$message.info('未检测到变更');
                return;
            }
            this.pendingChanges = changes;
            this.confirmDialogVisible = true;
        },
        confirmSave: function () {
            var self = this;
            var cohortId = this.selectedCohortId;
            var cohortName = this.selectedCohort ? this.selectedCohort.name : '';

            if (!this.overrides[cohortId]) this.overrides[cohortId] = {};
            if (!this.overrides[cohortId][cohortName]) this.overrides[cohortId][cohortName] = {};

            this.resolvedRoles.forEach(function (role) {
                var draftPerms = self.editDraft[role.value];
                var roleOverrides = {};
                var hasChanges = false;
                Object.keys(draftPerms).forEach(function (key) {
                    if (draftPerms[key] !== role.permissions[key]) {
                        roleOverrides[key] = draftPerms[key];
                        hasChanges = true;
                    }
                });
                if (hasChanges) {
                    self.overrides[cohortId][cohortName][role.value] = roleOverrides;
                }
            });

            var dimLabels = {
                view: '查看数据', edit: '编辑设置', enroll: '入组审核',
                followup: '随访管理', export: '数据导出', manageMember: '成员管理',
                lockData: '锁定数据', archive: '归档队列'
            };

            var detailParts = this.pendingChanges.map(function (c) {
                return c.role + '的「' + (dimLabels[c.dimension] || c.dimension) + '」从' + (c.from ? '允许' : '禁止') + '改为' + (c.to ? '允许' : '禁止');
            });

            this.auditLogs.unshift({
                id: this.auditLogs.length + 1,
                time: new Date().toISOString().replace('T', ' ').slice(0, 19),
                user: this.currentUser.name,
                userRole: this.currentUser.role,
                action: '修改队列权限矩阵',
                actionType: 'config',
                detail: '队列「' + cohortName + '」权限变更：' + detailParts.join('；'),
                ip: '192.168.1.105',
                browser: 'Chrome 124.0',
                sensitivity: 'critical'
            });

            this.isEditing = false;
            this.editDraft = null;
            this.confirmDialogVisible = false;
            this.pendingChanges = [];
            this.$message.success('权限矩阵已更新，变更已记录至审计日志');
        },

        /* ---- 审计日志 ---- */
        getActionIcon: function (type) {
            var icons = {
                config: 'ph-gear', enroll: 'ph-user-plus', followup: 'ph-clipboard-text',
                data: 'ph-database', export: 'ph-download-simple', member: 'ph-users', lock: 'ph-lock'
            };
            return icons[type] || 'ph-circle';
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

        /* ---- 导出 ---- */
        exportAuditLog: function () {
            this.$message.success('审计日志导出任务已提交');
        }
    }
});