new Vue({
    el: '#app',
    data: {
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
        cohorts: mockCohorts
    },
    methods: {
        showCreateDialog() {
            this.createDialogVisible = true;
        },
        resetCreateForm() {
            this.createForm = { name: "", type: "", source: "dataset", targetCount: 100, description: "" };
        },
        createCohort() {
            this.$message.success("队列创建成功");
            this.createDialogVisible = false;
        },
        openCohort(cohort) {
            this.$message.info("进入队列: " + cohort.name);
        },
        lockCohort(cohort) {
            this.currentLockCohort = cohort;
            this.lockDialogVisible = true;
        },
        confirmLock() {
            this.$message.success("队列已锁定，基线快照已生成");
            this.lockDialogVisible = false;
            if (this.currentLockCohort) {
                this.currentLockCohort.status = "locked";
                this.currentLockCohort.statusText = "已锁定";
            }
        }
    }
});
