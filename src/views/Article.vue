<template>
  <div class="article-page" v-if="article">
    <div class="article-header">
      <div class="header-cover">
        <img :src="article.cover" :alt="article.title" />
        <div class="cover-overlay"></div>
      </div>
      <div class="header-content">
        <div class="article-meta">
          <span class="category">{{ article.category }}</span>
          <span class="divider">•</span>
          <span class="publish-time">{{ article.publishTime }}</span>
        </div>
        <h1 class="title">{{ article.title }}</h1>
        <div class="author-info">
          <img :src="article.authorAvatar" :alt="article.author" class="author-avatar" />
          <span class="author-name">{{ article.author }}</span>
          <span class="divider">•</span>
          <span class="views">
            <el-icon><View /></el-icon>
            {{ article.views }} 阅读
          </span>
          <span class="likes">
            <span class="emoji">{{ isLiked(article.id) ? '♥️' : '♡' }}</span>
            {{ article.likes + (isLiked(article.id) ? 1 : 0) }} 点赞
          </span>
        </div>
      </div>
    </div>

    <div class="article-body">
      <div class="article-content" v-html="article.content"></div>
      
      <div class="article-actions">
        <el-button type="primary" :icon="Back" @click="goBack">返回列表</el-button>
        <el-button :icon="Share">分享</el-button>
        <el-button 
          :type="isFavorited(article.id) ? 'warning' : 'default'"
          @click="handleFavorite"
        >
          <span class="emoji">{{ isFavorited(article.id) ? '⭐️' : '☆' }}</span>
          {{ isFavorited(article.id) ? '已收藏' : '收藏' }}
        </el-button>
        <el-button 
          :type="isLiked(article.id) ? 'danger' : 'default'"
          @click="handleLike"
        >
          <span class="emoji">{{ isLiked(article.id) ? '♥️' : '♡' }}</span>
          {{ isLiked(article.id) ? '已点赞' : '点赞' }}
        </el-button>
      </div>
    </div>

    <div class="comments-section">
      <h2 class="comments-title">
        <el-icon><ChatDotRound /></el-icon>
        评论 {{ comments.length }}
      </h2>

      <div class="comment-form">
        <div v-if="isLoggedIn()" class="comment-user-info">
          <img :src="user?.avatar" class="comment-user-avatar" />
          <span class="comment-user-name">{{ user?.name }}</span>
        </div>
        <div v-else class="comment-login-tip">
          <el-button type="primary" link @click="$emit('show-login')">登录</el-button>
          <span>后发表评论</span>
        </div>
        <el-input
          v-model="commentForm.content"
          type="textarea"
          placeholder="写下你的评论..."
          :rows="3"
          class="comment-textarea"
        />
        <el-button type="primary" @click="submitComment" :disabled="!canSubmit">
          发表评论
        </el-button>
      </div>

      <div class="comments-list" v-if="comments.length > 0">
        <div v-for="comment in comments" :key="comment.id" class="comment-item">
          <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.name}`" class="comment-avatar" />
          <div class="comment-content">
            <div class="comment-header">
              <span class="comment-name">{{ comment.name }}</span>
              <span class="comment-time">{{ comment.time }}</span>
            </div>
            <p class="comment-text">{{ comment.content }}</p>
          </div>
        </div>
      </div>
      <el-empty v-else description="暂无评论，快来抢沙发吧~" />
    </div>
  </div>
  <div v-else class="not-found">
    <el-empty description="文章不存在">
      <el-button type="primary" @click="goBack">返回首页</el-button>
    </el-empty>
  </div>

  <!-- 登录提示对话框 -->
  <el-dialog v-model="showLoginDialog" title="提示" width="400px" center>
    <div class="login-dialog-content">
      <el-icon class="login-icon"><Warning /></el-icon>
      <p>您需要先登录才能进行此操作</p>
    </div>
    <template #footer>
      <el-button @click="showLoginDialog = false">取消</el-button>
      <el-button type="primary" @click="goToLogin">去登录</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { View, Back, Share, ChatDotRound, Warning } from '@element-plus/icons-vue'
import { articles } from '../data/articles'
import { useComments, useArticleActions, useUser } from '../store'

const route = useRoute()
const router = useRouter()
const { getComments, addComment } = useComments()
const { isLiked, toggleLike, isFavorited, toggleFavorite } = useArticleActions()
const { user, isLoggedIn } = useUser()

// 登录对话框相关
const showLoginDialog = ref(false)
const openLoginDialog = () => {
  showLoginDialog.value = true
}
const goToLogin = () => {
  showLoginDialog.value = false
  // 触发全局登录对话框
  window.dispatchEvent(new CustomEvent('show-login-dialog'))
}

const article = ref(null)
const commentForm = ref({
  content: ''
})

const comments = computed(() => getComments(article.value?.id))

const canSubmit = computed(() => {
  return commentForm.value.content.trim()
})

const submitComment = () => {
  if (!isLoggedIn()) {
    ElMessage.warning('请先登录后再发表评论')
    return
  }
  
  if (!canSubmit.value) {
    ElMessage.warning('请输入评论内容')
    return
  }
  
  addComment(article.value.id, {
    name: user.value?.name || '匿名用户',
    content: commentForm.value.content.trim()
  })
  
  ElMessage.success('评论发布成功！')
  commentForm.value.content = ''
}

const handleLike = () => {
  if (!isLoggedIn()) {
    ElMessage.warning('请先登录后再点赞')
    openLoginDialog()
    return
  }
  const liked = toggleLike(article.value.id)
  ElMessage.success(liked ? '点赞成功！' : '已取消点赞')
}

const handleFavorite = () => {
  if (!isLoggedIn()) {
    ElMessage.warning('请先登录后再收藏')
    openLoginDialog()
    return
  }
  const favorited = toggleFavorite(article.value.id)
  ElMessage.success(favorited ? '收藏成功！' : '已取消收藏')
}

const goBack = () => {
  router.push('/')
}

onMounted(() => {
  const id = parseInt(route.params.id)
  article.value = articles.find(a => a.id === id)
  // 滚动到顶部
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>

<style scoped>
.article-page {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.article-header {
  position: relative;
  margin: -32px -20px 32px;
}

.header-cover {
  position: relative;
  height: 400px;
  overflow: hidden;
}

.header-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%);
}

.header-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 32px;
  color: white;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.category {
  background: var(--primary-color);
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 13px;
}

.divider {
  opacity: 0.6;
}

.publish-time {
  font-size: 14px;
  opacity: 0.9;
}

.title {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 20px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.author-info {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.author-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid white;
}

.author-name {
  font-weight: 500;
  font-size: 15px;
}

.author-info span:not(.author-avatar) {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  opacity: 0.9;
}

.article-body {
  background: var(--card-bg);
  border-radius: 12px;
  padding: 40px;
  margin-bottom: 32px;
  border: 1px solid var(--border-color);
}

.article-content {
  line-height: 1.8;
  color: var(--text-color);
}

.article-content :deep(h2) {
  font-size: 24px;
  font-weight: 600;
  margin: 32px 0 16px;
  color: var(--text-color);
}

.article-content :deep(h3) {
  font-size: 20px;
  font-weight: 600;
  margin: 24px 0 12px;
  color: var(--text-color);
}

.article-content :deep(p) {
  margin: 16px 0;
  font-size: 16px;
}

.article-content :deep(pre) {
  background: var(--bg-secondary);
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 16px 0;
  font-size: 14px;
  line-height: 1.6;
}

.article-content :deep(code) {
  font-family: 'Monaco', 'Menlo', monospace;
  background: var(--bg-secondary);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 14px;
}

.article-content :deep(pre code) {
  background: none;
  padding: 0;
}

.article-content :deep(ul),
.article-content :deep(ol) {
  margin: 16px 0;
  padding-left: 24px;
}

.article-content :deep(li) {
  margin: 8px 0;
}

.article-content :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 16px 0;
}

.article-content :deep(th),
.article-content :deep(td) {
  border: 1px solid var(--border-color);
  padding: 12px;
  text-align: left;
}

.article-content :deep(th) {
  background: var(--bg-secondary);
  font-weight: 600;
}

.article-actions {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--border-color);
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.comments-section {
  background: var(--card-bg);
  border-radius: 12px;
  padding: 32px;
  border: 1px solid var(--border-color);
}

.comments-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 24px;
}

.comment-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}

.comment-user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: var(--bg-secondary);
  border-radius: 8px;
  width: fit-content;
}

.comment-user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.comment-user-name {
  font-weight: 500;
  color: var(--text-color);
}

.comment-login-tip {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--text-secondary);
}

.comment-textarea {
  margin-bottom: 8px;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.comment-item {
  display: flex;
  gap: 16px;
}

.comment-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  flex-shrink: 0;
}

.comment-content {
  flex: 1;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.comment-name {
  font-weight: 600;
  color: var(--text-color);
}

.comment-time {
  font-size: 13px;
  color: var(--text-secondary);
}

.comment-text {
  color: var(--text-color);
  line-height: 1.6;
}

.not-found {
  padding: 60px 0;
}

.login-dialog-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 20px;
}

.login-icon {
  font-size: 48px;
  color: #e6a23c;
}

.login-dialog-content p {
  color: var(--text-color);
  font-size: 16px;
}

@media (max-width: 768px) {
  .header-cover {
    height: 280px;
  }

  .header-content {
    padding: 24px 20px;
  }

  .title {
    font-size: 24px;
  }

  .article-body {
    padding: 24px;
  }

  .comments-section {
    padding: 24px;
  }
}
</style>
