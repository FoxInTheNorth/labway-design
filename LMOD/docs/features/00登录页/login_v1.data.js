/**
 * 登录页 - 产品配置数据
 * 三款产品共用此数据结构，通过 currentProduct 切换
 */

// 当前产品配置（切换此项即可适配不同产品）
var currentProduct = 'LMOD';

// 产品配置映射
var productConfig = {
    LMOD: {
        name: '多组学数据管理系统',
        code: 'LMOD',
        backgroundImage: './LMOD.jpg',
        // 功能特性
        showRoleSelect: false,
        showCaptcha: false,
        showRememberMe: false,
        showRegister: false,
        // 角色选项
        roleOptions: []
    },
    LBIA: {
        name: '科研生信分析系统',
        code: 'LBIA',
        backgroundImage: './LBIA.jpg',
        // 功能特性
        showRoleSelect: true,
        showCaptcha: false,
        showRememberMe: false,
        showRegister: false,
        // 角色选项
        roleOptions: [
            { value: 'admin', label: '系统管理员' },
            { value: 'researcher', label: '科研人员' },
            { value: 'bi', label: '生信分析师' }
        ]
    },
    LRIS: {
        name: '科研实验室管理系统',
        code: 'LRIS',
        backgroundImage: './LRIS.jpg',
        // 功能特性
        showRoleSelect: true,
        showCaptcha: true,
        showRememberMe: true,
        showRegister: true,
        // 角色选项
        roleOptions: [
            { value: 'admin', label: '系统管理员' },
            { value: 'lab_manager', label: '实验室管理员' },
            { value: 'researcher', label: '科研人员' },
            { value: 'technician', label: '技术员' }
        ]
    }
};

// 版权信息
var copyrightText = 'Copyright © 2024 上海兰卫医学检验所股份有限公司 All rights reserved. 沪ICP备17044126号-1';