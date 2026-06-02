new Vue({
    el: '#app',
    data: {
        /* ---- 视图控制 ---- */
        currentView: 'list', // list | detail

        /* ---- 列表页 ---- */
        filterStatus: '',
        filterType: '',
        searchKeyword: '',
        cohorts: mockCohorts,

        /* ---- 详情页 ---- */
        detailTab: 'overview',
        activeCohort: null,

        /* ---- 创建向导 ---- */
        createDialogVisible: false,
        createMode: 'quick', // quick | wizard
        createStep: 0,
        createForm: {
            name: '',
            type: '',
            phase: '',
            source: 'empty',
            targetCount: 100,
            description: '',
            datasetId: '',
            dateRange: null,
            irbNo: '',
            irbDate: null,
            consentRequired: true
        },

        /* ---- 锁定 ---- */
        lockDialogVisible: false,
        currentLockCohort: null,

        /* ---- 成员管理 ---- */
        memberSearch: '',
        memberRoleFilter: '',
        inviteDialogVisible: false,
        inviteForm: { name: '', email: '', role: 'RA' },
        roleChangeDialogVisible: false,
        roleChangeTarget: null,
        roleChangeNewRole: '',
        permDialogVisible: false,
        permissionRoles: memberRoles,
        permissionMatrix: permissionMatrix,
        members: mockMembers,

        /* ---- 活动日志 ---- */
        activityLog: mockActivityLog,

        /* ---- 纳排条件 ---- */
        skipCriteria: false,
        criteriaEditVisible: false,
        criteriaEditDraft: null,
        criteriaPreviewCount: 342,
        criteria: mockCriteria,

        wizardCriteria: {
            inclusion: [
                { field: 'age', operator: '>=', value: '18' },
                { field: 'diagnosis', operator: 'contains', value: '非小细胞肺癌' }
            ],
            exclusion: [
                { field: 'comorbidity', operator: 'contains', value: '自身免疫性疾病' }
            ]
        },

        /* ---- 人群管理概览 ---- */
        populationStats: {
            all: 12,
            pending: 3,
            enrolled: 5,
            followup: 2,
            failed: 1,
            other: 1
        },
        pendingPatients: [
            { id: 'P20260401001', name: '王*明', gender: '男', age: 56, diagnosis: '非小细胞肺癌 IIIb期', enrollTime: '2026-04-27 10:15:42' },
            { id: 'P20260401002', name: '李*华', gender: '女', age: 48, diagnosis: '非小细胞肺癌 IV期', enrollTime: '2026-04-27 10:15:42' },
            { id: 'P20260401011', name: '郑*峰', gender: '男', age: 59, diagnosis: '非小细胞肺癌 IV期', enrollTime: '2026-04-27 10:15:42' }
        ]
    },

    computed: {
        filteredMembers: function () {
            var list = this.members;
            if (this.memberSearch) {
                var kw = this.memberSearch.toLowerCase();
                list = list.filter(function (m) {
                    return m.name.toLowerCase().indexOf(kw) !== -1 ||
                        m.department.toLowerCase().indexOf(kw) !== -1 ||
                        m.email.toLowerCase().indexOf(kw) !== -1;
                });
            }
            if (this.memberRoleFilter) {
                list = list.filter(function (m) { return m.role === this.memberRoleFilter; }.bind(this));
            }
            return list;
        },
        memberStats: function () {
            var total = this.members.length;
            var active = this.members.filter(function (m) { return m.status === 'active'; }).length;
            var pending = this.members.filter(function (m) { return m.status === 'pending'; }).length;
            return { total: total, active: active, pending: pending };
        }
    },

    methods: {
        /* ---- 创建向导 ---- */
        showCreateDialog: function (mode) {
            this.createMode = mode || 'quick';
            this.createStep = 0;
            this.createForm = {
                name: '', type: '', phase: '', source: 'empty',
                targetCount: 100, description: '', datasetId: '',
                dateRange: null, irbNo: '', irbDate: null, consentRequired: true
            };
            this.createDialogVisible = true;
        },
        nextStep: function () {
            if (this.createStep < 3) this.createStep = this.createStep + 1;
        },
        prevStep: function () {
            if (this.createStep > 0) this.createStep = this.createStep - 1;
        },
        quickCreate: function () {
            if (!this.createForm.name) {
                this.$message.warning('请输入队列名称');
                return;
            }
            this.$message.success('空队列「' + this.createForm.name + '」创建成功，可在后续补充纳排条件和伦理配置');
            this.createDialogVisible = false;
        },
        wizardCreate: function () {
            if (!this.createForm.name) {
                this.$message.warning('请输入队列名称');
                return;
            }
            this.$message.success('队列「' + this.createForm.name + '」创建成功');
            this.createDialogVisible = false;
        },

        /* ---- 队列详情 ---- */
        openCohort: function (cohort) {
            this.activeCohort = cohort;
            this.detailTab = 'overview';
            this.currentView = 'detail';
            window.scrollTo(0, 0);
        },
        backToList: function () {
            this.currentView = 'list';
            this.activeCohort = null;
            this.detailTab = 'overview';
        },

        /* ---- 人群管理跳转 ---- */
        goToPopulation: function () {
            this.$message.info('跳转至人群管理页面');
            window.open('population_v1.html', '_self');
        },

        /* ---- 锁定 ---- */
        lockCohort: function (cohort) {
            this.currentLockCohort = cohort;
            this.lockDialogVisible = true;
        },
        confirmLock: function () {
            this.$message.success('队列已锁定，基线快照已生成');
            this.lockDialogVisible = false;
            if (this.currentLockCohort) {
                this.currentLockCohort.status = 'locked';
                this.currentLockCohort.statusText = '已锁定';
            }
        },

        /* ---- 成员管理 ---- */
        showInviteDialog: function () {
            this.inviteForm = { name: '', email: '', role: 'RA' };
            this.inviteDialogVisible = true;
        },
        confirmInvite: function () {
            if (!this.inviteForm.name || !this.inviteForm.email) {
                this.$message.warning('请填写成员姓名和邮箱');
                return;
            }
            var newMember = {
                id: this.members.length + 1,
                name: this.inviteForm.name,
                role: this.inviteForm.role,
                roleText: this.getRoleLabel(this.inviteForm.role),
                department: '待补充',
                email: this.inviteForm.email,
                phone: '-',
                joinTime: new Date().toISOString().slice(0, 10),
                lastActive: '-',
                status: 'pending',
                statusText: '待激活',
                avatar: this.inviteForm.name.charAt(0)
            };
            this.members.push(newMember);
            this.inviteDialogVisible = false;
            this.$message.success('邀请已发送至 ' + this.inviteForm.email);
        },
        showRoleChange: function (member) {
            this.roleChangeTarget = member;
            this.roleChangeNewRole = member.role;
            this.roleChangeDialogVisible = true;
        },
        confirmRoleChange: function () {
            if (this.roleChangeTarget) {
                this.roleChangeTarget.role = this.roleChangeNewRole;
                this.roleChangeTarget.roleText = this.getRoleLabel(this.roleChangeNewRole);
                this.roleChangeDialogVisible = false;
                this.$message.success('已更新 ' + this.roleChangeTarget.name + ' 的角色');
            }
        },
        removeMember: function (member) {
            var self = this;
            this.$confirm('确定移除成员 ' + member.name + '？', '移除确认', {
                confirmButtonText: '确认移除',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(function () {
                self.members = self.members.filter(function (m) { return m.id !== member.id; });
                self.$message.success('已移除成员');
            }).catch(function () {});
        },
        showPermissions: function () {
            this.permDialogVisible = true;
        },
        startEditCriteria: function () {
            this.criteriaEditVisible = true;
            this.criteriaEditDraft = {
                inclusion: this.criteria.inclusion.map(function (item) {
                    return { field: item.field, operator: item.operator, value: item.value };
                }),
                exclusion: this.criteria.exclusion.map(function (item) {
                    return { field: item.field, operator: item.operator, value: item.value };
                })
            };
            this.criteriaPreviewCount = Math.floor(Math.random() * 200) + 100;
        },
        cancelEditCriteria: function () {
            this.criteriaEditVisible = false;
            this.criteriaEditDraft = null;
        },
        saveCriteria: function () {
            this.criteria.inclusion = this.criteriaEditDraft.inclusion.slice();
            this.criteria.exclusion = this.criteriaEditDraft.exclusion.slice();
            this.criteriaEditVisible = false;
            this.$message.success('纳排条件已更新，预计匹配 ' + this.criteriaPreviewCount + ' 名患者');
        },
        addInclusionCondition: function () {
            if (this.criteriaEditDraft) {
                this.criteriaEditDraft.inclusion.push({ field: 'age', operator: '>=', value: '', logic: 'AND' });
            }
        },
        addExclusionCondition: function () {
            if (this.criteriaEditDraft) {
                this.criteriaEditDraft.exclusion.push({ field: 'age', operator: 'contains', value: '', logic: 'OR' });
            }
        },
        getRoleLabel: function (roleValue) {
            var found = memberRoles.find(function (r) { return r.value === roleValue; });
            return found ? found.label : roleValue;
        },

        /* ---- 工具 ---- */
        getActivityIcon: function (type) {
            var icons = {
                config: 'ph-gear', enroll: 'ph-user-plus', followup: 'ph-clipboard-text',
                data: 'ph-database', member: 'ph-users', lock: 'ph-lock'
            };
            return icons[type] || 'ph-circle';
        }
    }
});