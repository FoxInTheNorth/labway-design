new Vue({
    el: '#app',
    data: {
        /* ---- 视图控制 ---- */
        currentView: 'list', // list | groups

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
        excludeForm: {
            reason: '',
            note: ''
        },

        /* ---- 批量操作 ---- */
        batchActionVisible: false,
        batchAction: ''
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
        }
    },

    methods: {
        /* ---- 列表操作 ---- */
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

        /* ---- 审核 ---- */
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

        /* ---- 批量操作 ---- */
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

        /* ---- 分组 ---- */
        selectGroup: function (groupId) {
            this.selectedGroupId = groupId;
        },

        /* ---- 工具 ---- */
        getStatusStyle: function (status) {
            var found = this.patientStatuses.find(function (s) { return s.value === status; });
            return found ? { color: found.color, background: found.bg } : {};
        }
    }
});