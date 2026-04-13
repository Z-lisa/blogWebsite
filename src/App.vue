<template>
  <div class="app" :class="{ dark: isDark }">
    <header class="header">
      <div class="header-content">
        <router-link to="/" class="logo">
          <el-icon><EditPen /></el-icon>
          <span>博客天地</span>
        </router-link>
        <nav class="nav">
          <router-link to="/" class="nav-link">首页</router-link>
          <a href="#" class="nav-link" @click.prevent="goToWriteBlog">写博客</a>
          <router-link to="/favorites" class="nav-link">收藏夹</router-link>
        </nav>
        <div class="header-actions">
          <el-button 
            v-if="user"
            class="user-btn"
            @click="showUserMenu = !showUserMenu"
          >
            <img :src="user.avatar" class="user-avatar" />
            <span>{{ user.name }}</span>
          </el-button>
          <el-button v-else type="primary" @click="showLoginDialog = true">
            登录
          </el-button>
          <el-button 
            :icon="isDark ? Sunny : Moon" 
            circle 
            @click="toggleTheme"
            class="theme-btn"
          />
        </div>
      </div>
    </header>

    <main class="main">
      <router-view />
    </main>

    <footer class="footer">
      <div class="footer-content">
        <p>© 2026 博客天地 - 发现精彩文章</p>
        <p class="footer-links">
          <a href="#">关于我们</a>
          <a href="#">联系方式</a>
          <a href="#">隐私政策</a>
        </p>
      </div>
    </footer>

    <transition name="fade">
      <div v-if="showBackTop" class="back-top" @click="backToTop">
        <el-icon><Top /></el-icon>
      </div>
    </transition>

    <el-dialog v-model="showLoginDialog" title="登录" width="400px" center>
      <div class="login-tips">
        <el-icon><InfoFilled /></el-icon>
        <span>演示账号：可直接登录</span>
      </div>
      <el-form :model="loginForm" @submit.prevent="handleLogin">
        <el-form-item label="用户名">
          <el-input v-model="loginForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="fillDemoAccount">使用演示账号</el-button>
        <el-button type="primary" @click="handleLogin">登录</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showUserMenu" title="用户中心" width="500px">
      <div class="user-center">
        <div class="user-info">
          <img :src="user?.avatar" class="user-avatar-large" />
          <div class="user-details">
            <h3>{{ user?.name }}</h3>
            <p>{{ user?.email }}</p>
            <el-tag type="success" size="small">创作者</el-tag>
          </div>
        </div>
        <el-divider />
        <div class="user-stats">
          <div class="stat-item">
            <span class="stat-value">{{ userStats.articles }}</span>
            <span class="stat-label">文章</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ userStats.followers }}</span>
            <span class="stat-label">粉丝</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ userStats.views }}</span>
            <span class="stat-label">访问量</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ userStats.likes }}</span>
            <span class="stat-label">获赞</span>
          </div>
        </div>
        <el-divider />
        <div class="user-actions">
          <el-button type="primary" @click="goToWriteBlog">
            <el-icon><EditPen /></el-icon>
            写博客
          </el-button>
          <el-button type="danger" @click="handleLogout">退出登录</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Sunny, Moon, EditPen, Top, InfoFilled, Upload } from '@element-plus/icons-vue'
import { useTheme, useUser } from './store'

const router = useRouter()
const { isDark, toggleTheme } = useTheme()
const { user, login, logout } = useUser()

const showBackTop = ref(false)
const showLoginDialog = ref(false)
const showUserMenu = ref(false)
const loginForm = ref({
  username: '',
  password: ''
})

const userStats = ref({
  articles: 12,
  followers: 328,
  views: 5621,
  likes: 1847
})

const handleScroll = () => {
  showBackTop.value = window.scrollY > 300
}

const backToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const fillDemoAccount = () => {
  loginForm.value = {
    username: 'demo_user',
    password: '123456'
  }
}

const generateAvatar = (username) => {
  const seeds = [
    'Felix', 'Aneka', 'Bob', 'Annie', 'Coco', 'Diana', 'Eva', 'Frank',
    'Grace', 'Henry', 'Ivy', 'Jack', 'Kate', 'Leo', 'Mary', 'Nick',
    'Olivia', 'Peter', 'Quinn', 'Rose', 'Sam', 'Tina', 'Uma', 'Victor'
  ]
  const seed = seeds[username.length % seeds.length] || username
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`
}

const handleLogin = () => {
  if (!loginForm.value.username || !loginForm.value.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }
  
  // 使用用户名作为用户ID，确保同一用户每次登录ID相同
  const userId = loginForm.value.username.trim().toLowerCase()
  
  login({
    id: userId,
    name: loginForm.value.username,
    email: `${loginForm.value.username}@blog.com`,
    avatar: generateAvatar(loginForm.value.username)
  })
  
  ElMessage.success(`欢迎回来，${loginForm.value.username}！`)
  showLoginDialog.value = false
  loginForm.value = { username: '', password: '' }
}

const handleLogout = () => {
  logout()
  showUserMenu.value = false
  ElMessage.success('已退出登录')
}

const goToWriteBlog = () => {
  if (!user.value) {
    showLoginDialog.value = true
    ElMessage.warning('请先登录')
    return
  }
  showUserMenu.value = false
  router.push('/write')
}

const goToContribute = () => {
  if (!user.value) {
    showLoginDialog.value = true
    ElMessage.warning('请先登录')
    return
  }
  showUserMenu.value = false
  router.push('/contribute')
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('show-login-dialog', handleShowLoginDialog)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('show-login-dialog', handleShowLoginDialog)
})

const handleShowLoginDialog = () => {
  showLoginDialog.value = true
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg-color);
  border-bottom: 1px solid var(--border-color);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 700;
  color: var(--primary-color);
  text-decoration: none;
  transition: opacity 0.3s;
}

.logo:hover {
  opacity: 0.8;
}

.logo .el-icon {
  font-size: 24px;
}

.nav {
  display: flex;
  gap: 32px;
}

.nav-link {
  color: var(--text-color);
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  transition: color 0.3s;
  position: relative;
  cursor: pointer;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary-color);
  transition: width 0.3s;
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
  width: 100%;
}

.nav-link:hover {
  color: var(--primary-color);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-btn {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
}

.theme-btn {
  transition: transform 0.3s;
}

.theme-btn:hover {
  transform: rotate(15deg);
}

.main {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 32px 20px;
}

.footer {
  background: var(--bg-color);
  border-top: 1px solid var(--border-color);
  padding: 32px 20px;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.footer p {
  color: var(--text-color);
  margin: 0 0 12px;
  opacity: 0.8;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 24px;
}

.footer-links a {
  color: var(--text-color);
  text-decoration: none;
  opacity: 0.7;
  transition: opacity 0.3s;
}

.footer-links a:hover {
  opacity: 1;
  color: var(--primary-color);
}

.back-top {
  position: fixed;
  bottom: 80px;
  right: 32px;
  width: 44px;
  height: 44px;
  background: var(--primary-color);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
  transition: all 0.3s;
  z-index: 99;
}

.back-top:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 16px rgba(64, 158, 255, 0.4);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.login-tips {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: #f0f9ff;
  border-radius: 8px;
  margin-bottom: 20px;
  color: #409eff;
  font-size: 14px;
}

.login-tips .el-icon {
  font-size: 18px;
}

.user-center {
  padding: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-avatar-large {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 3px solid var(--primary-color);
}

.user-details h3 {
  margin: 0 0 8px;
  font-size: 20px;
}

.user-details p {
  margin: 0 0 8px;
  color: var(--text-secondary);
}

.user-stats {
  display: flex;
  justify-content: space-around;
  padding: 20px 0;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 24px;
  font-weight: 600;
  color: var(--primary-color);
}

.stat-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.user-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

@media (max-width: 768px) {
  .nav {
    display: none;
  }

  .header-content {
    padding: 0 16px;
  }

  .main {
    padding: 20px 16px;
  }

  .back-top {
    bottom: 24px;
    right: 16px;
  }
}
</style>
