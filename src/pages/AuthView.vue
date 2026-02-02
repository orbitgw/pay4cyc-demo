<script>
export default {
  data() {
    return {
      activeTab: 'login',

      loginForm: {
        email: '',
        password: ''
      },
      
      registerForm: {
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      
      loginError: '',
      registerError: '',
      
      isValid: {
        login: true,
        register: true
      }
    }
  },
  
  methods: {
    switchToLogin() {
      this.activeTab = 'login';
      this.clearErrors();
    },
    
    switchToRegister() {
      this.activeTab = 'register';
      this.clearErrors();
    },

    handleLogin() {
      this.clearErrors();
      
      if (!this.loginForm.email || !this.loginForm.password) {
        this.loginError = '请填写所有必填字段';
        this.isValid.login = false;
        return;
      }
      
      if (!this.isValidEmail(this.loginForm.email)) {
        this.loginError = '请输入有效的邮箱地址';
        this.isValid.login = false;
        return;
      }
      
      this.isValid.login = true;
      console.log('登录请求:', this.loginForm);
    },
    
    handleRegister() {
      this.clearErrors();
      
      if (!this.registerForm.username || !this.registerForm.email || !this.registerForm.password) {
        this.registerError = '请填写所有必填字段';
        this.isValid.register = false;
        return;
      }
      
      if (!this.isValidEmail(this.registerForm.email)) {
        this.registerError = '请输入有效的邮箱地址';
        this.isValid.register = false;
        return;
      }
      
      if (this.registerForm.password.length < 6) {
        this.registerError = '密码长度至少为6位';
        this.isValid.register = false;
        return;
      }
      
      if (this.registerForm.password !== this.registerForm.confirmPassword) {
        this.registerError = '两次输入的密码不一致';
        this.isValid.register = false;
        return;
      }
      

      this.isValid.register = true;
      console.log('注册请求:', this.registerForm);
    },
    
    isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    },
    
    clearErrors() {
      this.loginError = '';
      this.registerError = '';
      this.isValid.login = true;
      this.isValid.register = true;
    },

    resetLoginForm() {
      this.loginForm = {
        email: '',
        password: ''
      };
    },
    
    resetRegisterForm() {
      this.registerForm = {
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      };
    },
    
    fillDemoData() {
      if (this.activeTab === 'login') {
        this.loginForm.email = 'demo@example.com';
        this.loginForm.password = '123456';
      } else {
        this.registerForm.username = 'demo_user';
        this.registerForm.email = 'demo@example.com';
        this.registerForm.password = '123456';
        this.registerForm.confirmPassword = '123456';
      }
    }
  },
  
  mounted() {
    const type = this.$route.params.type;

    if(type === 'register') {
      this.activeTab = 'register';
    }
    if(type === 'login') {
      this.activeTab = 'login';
    }
  }
}
</script>

<template>
  <div class="auth-container">
    <div class="auth-card">
      <!-- 表单切换按钮 -->
      <div class="form-tabs">
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'login' }"
          @click="activeTab = 'login'"
        >
          登录
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'register' }"
          @click="activeTab = 'register'"
        >
          注册
        </button>
      </div>

      <!-- 登录表单 -->
      <div v-if="activeTab === 'login'" class="form-wrapper">
        <h2 class="form-title">用户登录</h2>
        
        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label>邮箱地址</label>
            <input 
              type="email" 
              v-model="loginForm.email"
              placeholder="请输入邮箱"
              required
            >
          </div>
          
          <div class="form-group">
            <label>密码</label>
            <input 
              type="password" 
              v-model="loginForm.password"
              placeholder="请输入密码"
              required
            >
          </div>
          
          <button type="submit" class="submit-btn">登录</button>
          
          <div class="form-footer">
            <p>还没有账户？ <a @click.prevent="activeTab = 'register'">立即注册</a></p>
          </div>
        </form>
      </div>

      <!-- 注册表单 -->
      <div v-else class="form-wrapper">
        <h2 class="form-title">用户注册</h2>
        
        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <label>用户名</label>
            <input 
              type="text" 
              v-model="registerForm.username"
              placeholder="请输入用户名"
              required
            >
          </div>
          
          <div class="form-group">
            <label>邮箱地址</label>
            <input 
              type="email" 
              v-model="registerForm.email"
              placeholder="请输入邮箱"
              required
            >
          </div>
          
          <div class="form-group">
            <label>密码</label>
            <input 
              type="password" 
              v-model="registerForm.password"
              placeholder="请输入密码"
              required
            >
          </div>
          
          <button type="submit" class="submit-btn">注册</button>
          
          <div class="form-footer">
            <p>已有账户？ <a @click.prevent="activeTab = 'login'">立即登录</a></p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  padding: 20px;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
}

.form-tabs {
  display: flex;
  margin-bottom: 30px;
  border-bottom: 2px solid #e9ecef;
}

.tab-btn {
  flex: 1;
  padding: 12px 0;
  background: none;
  border: none;
  font-size: 16px;
  font-weight: 500;
  color: #6c757d;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-btn.active {
  color: #4e73df;
  border-bottom: 2px solid #4e73df;
  margin-bottom: -2px;
}

.form-title {
  color: #333;
  text-align: center;
  margin-bottom: 25px;
  font-size: 24px;
  font-weight: 600;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.form-group input:focus {
  outline: none;
  border-color: #4e73df;
  box-shadow: 0 0 0 2px rgba(78, 115, 223, 0.1);
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background-color: #4e73df;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
}

.submit-btn:hover {
  background-color: #2e59d9;
}

.form-footer {
  margin-top: 25px;
  text-align: center;
  color: #666;
  font-size: 14px;
}

.form-footer a {
  color: #4e73df;
  text-decoration: none;
  font-weight: 500;
  cursor: pointer;
}

.form-footer a:hover {
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 480px) {
  .auth-card {
    padding: 20px;
  }
  
  .form-title {
    font-size: 20px;
  }
}
</style>