new Vue({
    el: '#app',
    data: {
        /* ---- 视图控制 ---- */
        currentView: 'list', // list | detail

        /* ---- 列表页 ---- */
        filterStatus: '',
        filterType: '',
        searchKeyword: '',
        createDialogVisible: false,
        lockDialogVisible: false,
        currentLockCohort: null,
        createForm: {
            name: '',
            type: '',
            source: 'dataset',
            targetCount: 100,
            description: ''
        },
        cohorts: mockCohorts,

        /* ---- 详情页 ---- */
        detailTab: 'overview', // overview | criteria | members | log
        activeCohort: null,

        /* ---- 成员管理 ---- */
        memberSearch: '',
        memberRoleFilter: '',
        inviteDialogVisible: false,
        inviteForm: {
            name: '',
            email: '',
            role: 'RA'
        },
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
        criteria: mockCriteria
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
                list = list.filter(function (m) {
                    return m.role === this.memberRoleFilter;
                }.bind(this));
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
        /* ---- 列表页 ---- */
        showCreateDialog: function () {
            this.createDialogVisible = true;
        },
        resetCreateForm: function () {
            this.createForm = { name: "", type: "", source: "dataset", targetCount: 100, description: "" };
        },
        createCohort: function () {
            this.$message.success("队列创建成功");
            this.createDialogVisible = false;
        },
        lockCohort: function (cohort) {
            this.currentLockCohort = cohort;
            this.lockDialogVisible = true;
        },
        confirmLock: function () {
            this.$message.success("队列已锁定，基线快照已生成");
            this.lockDialogVisible = false;
            if (this.currentLockCohort) {
                this.currentLockCohort.status = "locked";
                this.currentLockCohort.statusText = "已锁定";
            }
        },

        /* ---- 进入队列 ---- */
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
        getRoleLabel: function (roleValue) {
            var found = memberRoles.find(function (r) { return r.value === roleValue; });
            return found ? found.label : roleValue;
        },
        getActivityIcon: function (type) {
            var icons = {
                config: 'ph-gear',
                enroll: 'ph-user-plus',
                followup: 'ph-clipboard-text',
                data: 'ph-database',
                member: 'ph-users',
                lock: 'ph-lock'
            };
            return icons[type] || 'ph-circle';
        }
    }
});