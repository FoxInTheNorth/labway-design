/**
 * 登录页 - Vue 实例 + 交互逻辑
 */
new Vue({
    el: '#app',
    data: function () {
        return {
            // 当前产品
            currentProduct: currentProduct,
            // 表单数据
            username: '',
            password: '',
            // 角色选择
            selectedRole: '',
            // 验证码
            captcha: '',
            captchaCode: '',
            // 记住密码
            rememberMe: false,
            // 密码可见性
            showPassword: false,
            // 加载状态
            loading: false,
            // 错误信息
            errorMessage: ''
        };
    },

    computed: {
        /**
         * 根据 currentProduct 获取当前产品配置
         */
        product: function () {
            return productConfig[this.currentProduct] || productConfig.LMOD;
        },

        /**
         * 背景图样式
         */
        bgStyle: function () {
            return {
                backgroundImage: 'url(' + this.product.backgroundImage + ')'
            };
        },

        /**
         * 密码输入框类型
         */
        passwordType: function () {
            return this.showPassword ? 'text' : 'password';
        }
    },

    methods: {
        /**
         * 切换产品（开发调试用）
         */
        switchProduct: function (code) {
            this.currentProduct = code;
            this.errorMessage = '';
            this.selectedRole = '';
            this.captcha = '';
            this.rememberMe = false;
            // 更新 data.js 中的变量，保持同步
            currentProduct = code;
            // 动态更新页面标题
            document.title = 'Labway - ' + this.product.name;
            // 重新初始化验证码
            var self = this;
            if (this.product.showCaptcha) {
                this.$nextTick(function () {
                    self.drawCaptcha();
                });
            }
        },

        /**
         * 切换密码可见性
         */
        togglePassword: function () {
            this.showPassword = !this.showPassword;
        },

        /**
         * 清除错误信息
         */
        clearError: function () {
            if (this.errorMessage) {
                this.errorMessage = '';
            }
        },

        /**
         * 表单验证（增强版，含角色/验证码校验）
         */
        validate: function () {
            if (!this.username.trim()) {
                this.errorMessage = '请输入用户名';
                return false;
            }
            if (!this.password) {
                this.errorMessage = '请输入密码';
                return false;
            }
            if (this.password.length < 4) {
                this.errorMessage = '密码长度不能少于4位';
                return false;
            }
            // 角色选择校验
            if (this.product.showRoleSelect && !this.selectedRole) {
                this.errorMessage = '请选择角色';
                return false;
            }
            // 验证码校验
            if (this.product.showCaptcha) {
                if (!this.captcha.trim()) {
                    this.errorMessage = '请输入验证码';
                    return false;
                }
                if (this.captcha.toLowerCase() !== this.captchaCode.toLowerCase()) {
                    this.errorMessage = '验证码错误，请重新输入';
                    this.refreshCaptcha();
                    this.captcha = '';
                    return false;
                }
            }
            return true;
        },

        /**
         * 处理登录
         */
        handleLogin: function () {
            // 清除之前的错误
            this.errorMessage = '';

            // 表单验证
            if (!this.validate()) {
                return;
            }

            var self = this;
            this.loading = true;

            // 模拟登录请求（实际对接后替换为 API 调用）
            setTimeout(function () {
                self.loading = false;

                // 模拟登录成功（实际根据后端返回状态判断）
                var success = true;

                if (success) {
                    // 登录成功，跳转到首页
                    console.log('[Login] 登录成功:', {
                        product: self.currentProduct,
                        username: self.username,
                        role: self.selectedRole || 'default',
                        rememberMe: self.rememberMe
                    });

                    // 登录成功跳转
                    window.location.href = '../01首页/homepage_v6.html';
                } else {
                    // 登录失败
                    self.errorMessage = '用户名或密码错误，请重试';
                }
            }, 1200);
        },

        /**
         * 生成随机验证码
         */
        generateCaptchaCode: function () {
            var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
            var code = '';
            for (var i = 0; i < 4; i++) {
                code += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return code;
        },

        /**
         * 绘制验证码到 Canvas
         */
        drawCaptcha: function () {
            var canvas = document.getElementById('captchaCanvas');
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            var code = this.generateCaptchaCode();
            this.captchaCode = code;

            // 背景
            ctx.fillStyle = '#f0f0f0';
            ctx.fillRect(0, 0, 120, 40);

            // 干扰线
            for (var i = 0; i < 4; i++) {
                ctx.strokeStyle = 'rgba(' +
                    Math.floor(Math.random() * 200) + ',' +
                    Math.floor(Math.random() * 200) + ',' +
                    Math.floor(Math.random() * 200) + ',0.5)';
                ctx.beginPath();
                ctx.moveTo(Math.random() * 120, Math.random() * 40);
                ctx.lineTo(Math.random() * 120, Math.random() * 40);
                ctx.stroke();
            }

            // 干扰点
            for (var j = 0; j < 30; j++) {
                ctx.fillStyle = 'rgba(' +
                    Math.floor(Math.random() * 200) + ',' +
                    Math.floor(Math.random() * 200) + ',' +
                    Math.floor(Math.random() * 200) + ',0.4)';
                ctx.beginPath();
                ctx.arc(Math.random() * 120, Math.random() * 40, 1, 0, Math.PI * 2);
                ctx.fill();
            }

            // 文字
            var colors = ['#c5285c', '#1e293b', '#7c3aed', '#059669', '#d97706'];
            for (var k = 0; k < code.length; k++) {
                ctx.font = 'bold 22px Arial, sans-serif';
                ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
                ctx.textBaseline = 'middle';
                ctx.save();
                ctx.translate(18 + k * 25, 20);
                ctx.rotate((Math.random() - 0.5) * 0.4);
                ctx.fillText(code[k], 0, 0);
                ctx.restore();
            }
        },

        /**
         * 刷新验证码
         */
        refreshCaptcha: function () {
            this.drawCaptcha();
        },

        /**
         * 免费注册（占位）
         */
        handleRegister: function () {
            this.$message && this.$message.info('注册功能开发中...');
        },

        /**
         * 回车键登录
         */
        handleKeyup: function (e) {
            if (e.key === 'Enter' || e.keyCode === 13) {
                this.handleLogin();
            }
        }
    },

    mounted: function () {
        // 动态设置页面标题
        document.title = 'Labway - ' + this.product.name;

        // 如果需要验证码，初始化绘制
        var self = this;
        if (this.product.showCaptcha) {
            this.$nextTick(function () {
                self.drawCaptcha();
            });
        }

        // 自动聚焦用户名输入框
        this.$nextTick(function () {
            var usernameInput = document.getElementById('login-username');
            if (usernameInput) {
                usernameInput.focus();
            }
        });
    }
});