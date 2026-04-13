<template>
  <div class="favorites-page">
    <div class="page-header">
      <h1>我的收藏</h1>
      <p>收藏的文章会在这里显示</p>
    </div>

    <div class="favorites-content" v-if="favoriteArticles.length > 0">
      <div class="favorites-grid">
        <article 
          v-for="article in favoriteArticles" 
          :key="article.id"
          class="article-card"
          @click="goToArticle(article.id)"
        >
          <div class="card-image">
            <img :src="article.cover" :alt="article.title" loading="lazy" />
            <span class="card-category">{{ article.category }}</span>
            <div class="card-overlay">
              <button 
                class="action-btn remove-btn"
                @click.stop="handleRemoveFavorite(article.id)"
              >
                <el-icon><Delete /></el-icon>
              </button>
            </div>
          </div>
          <div class="card-content">
            <h3 class="card-title">{{ article.title }}</h3>
            <p class="card-summary">{{ article.summary }}</p>
            <div class="card-meta">
              <div class="author-info">
                <img :src="article.authorAvatar" :alt="article.author" class="author-avatar" />
                <span class="author-name">{{ article.author }}</span>
              </div>
              <div class="meta-right">
                <span class="publish-time">
                  <el-icon><Calendar /></el-icon>
                  {{ formatDate(article.publishTime) }}
                </span>
              </div>
            </div>
            <div class="card-stats">
              <span class="stat-item">
                <el-icon><View /></el-icon>
                {{ article.views }}
              </span>
              <span class="stat-item">
                <span class="emoji">⭐️</span>
                {{ article.likes }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>

    <el-empty v-else description="还没有收藏任何文章">
      <el-button type="primary" @click="$router.push('/')">去首页看看</el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Delete, Calendar, View, Star } from '@element-plus/icons-vue'
import { articles } from '../data/articles'
import { useArticleActions, useUser } from '../store'

const router = useRouter()
const { isFavorited, toggleFavorite, getFavoriteArticles, currentUserId } = useArticleActions()
const { user } = useUser()

const favoriteArticles = computed(() => {
  currentUserId.value
  return getFavoriteArticles(articles)
})

const goToArticle = (id) => {
  router.push(`/article/${id}`)
}

const handleRemoveFavorite = (id) => {
  ElMessageBox.confirm('确定要取消收藏这篇文章吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    toggleFavorite(id)
    ElMessage.success('已取消收藏')
  }).catch(() => {})
}

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now - date
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days === 0) return '今天'
  if (days === 1) return '昨天'
  if (days < 7) return `${days}天前`
  return dateStr
}
</script>

<style scoped>
.favorites-page {
  min-height: 60vh;
}

.page-header {
  text-align: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-color) 100%);
  border-radius: 16px;
  margin-bottom: 32px;
}

.page-header h1 {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-color);
  margin-bottom: 12px;
}

.page-header p {
  font-size: 16px;
  color: var(--text-secondary);
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.article-card {
  background: var(--card-bg);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid var(--border-color);
}

.article-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
}

.card-image {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.article-card:hover .card-image img {
  transform: scale(1.05);
}

.card-category {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--primary-color);
  color: white;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.card-overlay {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.3s;
}

.article-card:hover .card-overlay {
  opacity: 1;
}

.action-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: white;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

.action-btn:hover {
  transform: scale(1.1);
}

.remove-btn:hover {
  color: #f56c6c;
  background: #fef0f0;
}

.card-content {
  padding: 16px;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}

.card-summary {
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 12px;
}

.card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.author-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
}

.author-name {
  font-size: 13px;
  color: var(--text-color);
  font-weight: 500;
}

.meta-right span {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-secondary);
}

.meta-right .el-icon {
  font-size: 12px;
}

.card-stats {
  display: flex;
  gap: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--border-color);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--text-secondary);
}

.stat-item .el-icon {
  font-size: 14px;
}

@media (max-width: 1024px) {
  .favorites-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .favorites-grid {
    grid-template-columns: 1fr;
  }

  .page-header h1 {
    font-size: 24px;
  }
}
</style>
