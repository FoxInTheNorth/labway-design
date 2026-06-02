/**
 * Labway LMOD 导航栏 Vue 全局组件
 * 
 * 使用方式：
 *   1. <script src="navbar-component.js"></script>
 *   2. <app-navbar active-module="workbench"></app-navbar>
 * 
 * Props:
 *   activeModule - 当前激活的一级模块名（workbench / exploration / cohort / management / system）
 */
(function () {
    // 自动推算导航栏资源基础路径
    var scriptEl = document.currentScript;
    var navbarBase = scriptEl
        ? scriptEl.src.replace(/navbar-component\.js.*$/, '')
        : '../00导航栏/';

    var AppNavbar = {
        props: {
            activeModule: {
                type: String,
                default: 'workbench'
            }
        },
        template: '\
        <header class="app-header">\
            <div class="header-left">\
                <div class="app-logo">\
                    <img :src="navbarBase + \'Logo.png\'" alt="Labway LMOD" class="logo-image">\
                </div>\
                <nav class="main-nav">\
                    <div class="nav-item" :class="{ active: currentModule === \'workbench\' }" @click="navigateTo(\'workbench\')">\
                        <i class="ph ph-house"></i><span>首页</span>\
                    </div>\
                    <!-- 数据探索 -->\
                    <div class="nav-item has-dropdown" :class="{ active: currentModule === \'exploration\' }"\
                        @mouseenter="openDropdown(\'exploration\')" @mouseleave="closeDropdown(\'exploration\')">\
                        <div class="nav-item-trigger">\
                            <i class="ph ph-magnifying-glass"></i><span>数据探索</span>\
                            <i class="ph ph-caret-down nav-arrow" :class="{ rotated: activeDropdown === \'exploration\' }"></i>\
                        </div>\
                        <transition name="dropdown-fade">\
                            <div class="nav-dropdown" v-show="activeDropdown === \'exploration\'">\
                                <div class="dropdown-section">\
                                    <div class="dropdown-section-title">数据集</div>\
                                    <a class="dropdown-item" @click="navigateTo(\'exploration\', \'dataset-list\')">\
                                        <i class="ph ph-database"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">数据集列表</span>\
                                            <span class="dropdown-item-desc">管理动态数据集，实时筛选条件下的数据变化</span>\
                                        </div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'exploration\', \'cross-section\')">\
                                        <i class="ph ph-crop"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">横断面数据</span>\
                                            <span class="dropdown-item-desc">基于数据集的时间切片快照</span>\
                                        </div>\
                                    </a>\
                                </div>\
                            </div>\
                        </transition>\
                    </div>\
                    <!-- 队列研究 -->\
                    <div class="nav-item has-dropdown" :class="{ active: currentModule === \'cohort\' }"\
                        @mouseenter="openDropdown(\'cohort\')" @mouseleave="closeDropdown(\'cohort\')">\
                        <div class="nav-item-trigger">\
                            <i class="ph ph-users-three"></i><span>队列研究</span>\
                            <i class="ph ph-caret-down nav-arrow" :class="{ rotated: activeDropdown === \'cohort\' }"></i>\
                        </div>\
                        <transition name="dropdown-fade">\
                            <div class="nav-dropdown" v-show="activeDropdown === \'cohort\'">\
                                <div class="dropdown-section">\
                                    <div class="dropdown-section-title">队列管理</div>\
                                    <a class="dropdown-item" @click="navigateTo(\'cohort\', \'cohort-list\')">\
                                        <i class="ph ph-clipboard-text"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">队列列表</span>\
                                            <span class="dropdown-item-desc">全生命周期管理：入组 → 随访 → 锁定 → 归档</span>\
                                        </div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'cohort\', \'enrollment\')">\
                                        <i class="ph ph-user-plus"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">入组管理</span>\
                                            <span class="dropdown-item-desc">自动筛选 + 人工审核，配置入排标准</span>\
                                        </div>\
                                    </a>\
                                </div>\
                                <div class="dropdown-divider"></div>\
                                <div class="dropdown-section">\
                                    <div class="dropdown-section-title">研究执行</div>\
                                    <a class="dropdown-item" @click="navigateTo(\'cohort\', \'crf-forms\')">\
                                        <i class="ph ph-notebook"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">CRF 表单</span>\
                                            <span class="dropdown-item-desc">病例报告表设计、数据采集与质控</span>\
                                        </div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'cohort\', \'followup\')">\
                                        <i class="ph ph-calendar-check"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">随访管理</span>\
                                            <span class="dropdown-item-desc">随访计划、记录填写、失访率监控</span>\
                                        </div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'cohort\', \'analysis\')">\
                                        <i class="ph ph-chart-line"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">分析结果</span>\
                                            <span class="dropdown-item-desc">生信分析任务状态与统计报告</span>\
                                        </div>\
                                    </a>\
                                </div>\
                            </div>\
                        </transition>\
                    </div>\
                    <!-- 数据管理 -->\
                    <div class="nav-item has-dropdown" :class="{ active: currentModule === \'management\' }"\
                        @mouseenter="openDropdown(\'management\')" @mouseleave="closeDropdown(\'management\')">\
                        <div class="nav-item-trigger">\
                            <i class="ph ph-hard-drives"></i><span>数据管理</span>\
                            <i class="ph ph-caret-down nav-arrow" :class="{ rotated: activeDropdown === \'management\' }"></i>\
                        </div>\
                        <transition name="dropdown-fade">\
                            <div class="nav-dropdown" v-show="activeDropdown === \'management\'">\
                                <div class="dropdown-section">\
                                    <div class="dropdown-section-title">文件与数据</div>\
                                    <a class="dropdown-item" @click="navigateTo(\'management\', \'file-manage\')">\
                                        <i class="ph ph-folder-open"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">文件管理</span>\
                                            <span class="dropdown-item-desc">上传、绑定患者、检索、回收站</span>\
                                        </div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'management\', \'dataset-approval\')">\
                                        <i class="ph ph-seal-check"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">数据集审批</span>\
                                            <span class="dropdown-item-desc">两级审批流转：所有者一审 → 领导二审</span>\
                                        </div>\
                                    </a>\
                                    <a class="dropdown-item" v-if="isAdmin" @click="navigateTo(\'management\', \'schedule\')">\
                                        <i class="ph ph-clock"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">调度管理</span>\
                                            <span class="dropdown-item-desc">数据采集任务调度（管理员）</span>\
                                        </div>\
                                    </a>\
                                </div>\
                                <div class="dropdown-divider"></div>\
                                <div class="dropdown-section">\
                                    <div class="dropdown-section-title">知识库</div>\
                                    <a class="dropdown-item" @click="navigateTo(\'management\', \'knowledge-gene\')">\
                                        <i class="ph ph-dna"></i>\
                                        <div class="dropdown-item-content"><span class="dropdown-item-label">基因解析</span></div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'management\', \'knowledge-mutation\')">\
                                        <i class="ph ph-magnet"></i>\
                                        <div class="dropdown-item-content"><span class="dropdown-item-label">突变解析</span></div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'management\', \'knowledge-drug\')">\
                                        <i class="ph ph-pill"></i>\
                                        <div class="dropdown-item-content"><span class="dropdown-item-label">药物信息</span></div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'management\', \'knowledge-targeted\')">\
                                        <i class="ph ph-crosshair"></i>\
                                        <div class="dropdown-item-content"><span class="dropdown-item-label">靶向药物</span></div>\
                                    </a>\
                                </div>\
                            </div>\
                        </transition>\
                    </div>\
                    <!-- 系统管理 -->\
                    <div class="nav-item has-dropdown" :class="{ active: currentModule === \'system\' }"\
                        @mouseenter="openDropdown(\'system\')" @mouseleave="closeDropdown(\'system\')">\
                        <div class="nav-item-trigger">\
                            <i class="ph ph-gear"></i><span>系统管理</span>\
                            <i class="ph ph-caret-down nav-arrow" :class="{ rotated: activeDropdown === \'system\' }"></i>\
                        </div>\
                        <transition name="dropdown-fade">\
                            <div class="nav-dropdown" v-show="activeDropdown === \'system\'">\
                                <div class="dropdown-section">\
                                    <div class="dropdown-section-title">组织与权限</div>\
                                    <a class="dropdown-item" @click="navigateTo(\'system\', \'org\')">\
                                        <i class="ph ph-buildings"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">组织管理</span>\
                                            <span class="dropdown-item-desc">科室 / 课题组层级配置</span>\
                                        </div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'system\', \'role\')">\
                                        <i class="ph ph-shield-check"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">角色管理</span>\
                                            <span class="dropdown-item-desc">角色权限矩阵配置</span>\
                                        </div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'system\', \'user\')">\
                                        <i class="ph ph-users"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">用户管理</span>\
                                            <span class="dropdown-item-desc">账号、归属、启用 / 禁用</span>\
                                        </div>\
                                    </a>\
                                </div>\
                                <div class="dropdown-divider"></div>\
                                <div class="dropdown-section">\
                                    <div class="dropdown-section-title">审计与配置</div>\
                                    <a class="dropdown-item" @click="navigateTo(\'system\', \'audit-log\')">\
                                        <i class="ph ph-clock-counter-clockwise"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">审计日志</span>\
                                            <span class="dropdown-item-desc">登录日志 + 操作日志审计</span>\
                                        </div>\
                                    </a>\
                                    <a class="dropdown-item" @click="navigateTo(\'system\', \'sys-config\')">\
                                        <i class="ph ph-wrench"></i>\
                                        <div class="dropdown-item-content">\
                                            <span class="dropdown-item-label">系统配置</span>\
                                            <span class="dropdown-item-desc">菜单管理、系统参数配置</span>\
                                        </div>\
                                    </a>\
                                </div>\
                            </div>\
                        </transition>\
                    </div>\
                </nav>\
            </div>\
            <div class="header-right">\
                <div class="notification-bell" @click="toggleNotifications">\
                    <i class="ph ph-bell text-lg"></i>\
                    <span class="notification-dot" v-if="notificationCount > 0"></span>\
                    <span class="notification-badge" v-if="notificationCount > 0">{{ notificationCount }}</span>\
                </div>\
                <i class="ph ph-circle-question text-lg opacity-70 cursor-pointer help-icon"></i>\
                <div class="header-divider"></div>\
                <span class="user-dept text-sm">{{ user.department }}</span>\
                <el-dropdown trigger="click" @command="handleUserCommand">\
                    <div class="user-avatar cursor-pointer">{{ user.avatar }}</div>\
                    <el-dropdown-menu slot="dropdown">\
                        <el-dropdown-item command="profile"><i class="ph ph-user mr-2"></i>个人设置</el-dropdown-item>\
                        <el-dropdown-item command="workbench"><i class="ph ph-house mr-2"></i>我的工作台</el-dropdown-item>\
                        <el-dropdown-item divided command="logout"><i class="ph ph-sign-out mr-2"></i>退出登录</el-dropdown-item>\
                    </el-dropdown-menu>\
                </el-dropdown>\
            </div>\
        </header>',

        data: function () {
            return {
                navbarBase: navbarBase,
                activeDropdown: null,
                currentModule: this.activeModule,
                notificationCount: 3,
                user: {
                    name: '张研究员',
                    avatar: '张',
                    department: '肿瘤内科',
                    role: 'PI'
                },
                isAdmin: true,
                dropdownTimer: null
            };
        },

        watch: {
            activeModule: function (val) {
                this.currentModule = val;
            }
        },

        methods: {
            openDropdown: function (name) {
                clearTimeout(this.dropdownTimer);
                this.activeDropdown = name;
            },
            closeDropdown: function (name) {
                var self = this;
                this.dropdownTimer = setTimeout(function () {
                    if (self.activeDropdown === name) {
                        self.activeDropdown = null;
                    }
                }, 150);
            },
            navigateTo: function (module, subKey) {
                this.currentModule = module;
                this.activeDropdown = null;
                this.$emit('navigate', { module: module, sub: subKey });
            },
            toggleNotifications: function () {
                // 通知面板切换逻辑
            },
            handleUserCommand: function (command) {
                this.$emit('user-command', command);
                if (command === 'workbench') {
                    this.navigateTo('workbench');
                }
            }
        }
    };

    // 注册为 Vue 全局组件
    if (typeof Vue !== 'undefined') {
        Vue.component('app-navbar', AppNavbar);
    }
})();