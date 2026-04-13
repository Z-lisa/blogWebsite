<template>
  <div class="home">
    <section class="hero">
      <h1>探索技术的无限可能</h1>
      <p>分享知识，传递价值，让学习成为一种生活方式</p>
    </section>

    <section class="stats-section">
      <div class="stats-card">
        <div class="stat-header">
          <h3>文章数据统计</h3>
          <el-radio-group v-model="chartPeriod" size="small">
            <el-radio-button label="week">本周</el-radio-button>
            <el-radio-button label="month">本月</el-radio-button>
            <el-radio-button label="year">本年</el-radio-button>
          </el-radio-group>
        </div>
        <div class="charts-container">
          <div class="chart-wrapper">
            <div ref="viewsChartRef" class="chart"></div>
          </div>
          <div class="chart-wrapper">
            <div ref="categoryChartRef" class="chart"></div>
          </div>
          <div class="chart-wrapper">
            <div ref="topArticlesChartRef" class="chart"></div>
          </div>
          <div class="chart-wrapper">
            <div ref="activityChartRef" class="chart"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="filter-bar">
      <div class="category-tabs">
        <button 
          :class="['tab', { active: selectedCategory === '' }]"
          @click="selectCategory('')"
        >
          全部
        </button>
        <button 
          v-for="cat in categories" 
          :key="cat"
          :class="['tab', { active: selectedCategory === cat }]"
          @click="selectCategory(cat)"
        >
          {{ cat }}
        </button>
      </div>
      <div class="filter-actions">
        <el-select v-model="sortBy" placeholder="排序方式" class="sort-select">
          <el-option label="最新发布" value="latest" />
          <el-option label="最多阅读" value="views" />
          <el-option label="最多点赞" value="likes" />
        </el-select>
      </div>
    </section>

    <section class="search-section">
      <div class="search-bar">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索文章标题或关键词..."
          size="large"
          clearable
          @input="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>
    </section>

    <div class="main-content">
      <div class="articles-section">
        <div class="section-header">
          <h2>{{ selectedCategory || '全部' }}文章</h2>
          <span class="article-count">共 {{ filteredArticles.length }} 篇</span>
        </div>

        <transition-group name="article-list" tag="div" class="articles-grid">
          <article 
            v-for="(article, index) in paginatedArticles" 
            :key="index"
            class="article-card"
            @click="goToArticle(article.id)"
          >
            <div class="card-image">
              <img :src="article.cover" :alt="article.title" loading="lazy" />
              <span class="card-category">{{ article.category }}</span>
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
                <button 
                  class="stat-item like-btn"
                  :class="{ liked: isLiked(article.id) }"
                  @click.stop="handleLike(article.id)"
                >
                  <span class="emoji-icon">{{ isLiked(article.id) ? '♥️' : '♡' }}</span>
                  {{ article.likes + (isLiked(article.id) ? 1 : 0) }}
                </button>
                <button 
                  class="stat-item favorite-btn"
                  :class="{ active: isFavorited(article.id) }"
                  @click.stop="handleFavorite(article.id)"
                >
                  <span class="emoji-icon">{{ isFavorited(article.id) ? '⭐️' : '☆' }}</span>
                </button>
              </div>
            </div>
          </article>
        </transition-group>

        <el-empty v-if="filteredArticles.length === 0" description="暂无搜索结果" />

        <div class="pagination-wrapper" v-if="filteredArticles.length > 0">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[6, 9, 12]"
            :total="filteredArticles.length"
            layout="total, sizes, prev, pager, next, jumper"
            background
            @size-change="handleSizeChange"
            @current-change="handlePageChange"
          />
        </div>
      </div>

      <aside class="sidebar">
        <div class="sidebar-section hot-articles">
          <h3 class="sidebar-title">
            <el-icon><TrendCharts /></el-icon>
            热门文章
          </h3>
          <div class="hot-list">
            <div 
              v-for="article in hotArticles" 
              :key="article.id" 
              class="hot-item"
              @click="goToArticle(article.id)"
            >
              <span class="hot-rank">{{ hotArticles.indexOf(article) + 1 }}</span>
              <div class="hot-info">
                <h4>{{ article.title }}</h4>
                <span class="hot-views">
                  <el-icon><View /></el-icon>
                  {{ article.views }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="sidebar-section tags-section">
          <h3 class="sidebar-title">
            <el-icon><PriceTag /></el-icon>
            热门标签
          </h3>
          <div class="tags-cloud">
            <span 
              v-for="tag in tags" 
              :key="tag" 
              class="tag"
              @click="searchByTag(tag)"
            >
              {{ tag }}
            </span>
          </div>
        </div>

        <div class="sidebar-section favorites-section" v-if="favoriteArticles.length > 0">
          <h3 class="sidebar-title">
            <el-icon><Star /></el-icon>
            我的收藏
          </h3>
          <div class="favorites-list">
            <div 
              v-for="article in favoriteArticles"
              :key="article.id"
              class="favorite-item"
              @click="goToArticle(article.id)"
            >
              <img :src="article.cover" :alt="article.title" />
              <span>{{ article.title }}</span>
            </div>
          </div>
        </div>
      </aside>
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
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import { Search, Calendar, View, TrendCharts, PriceTag, Star, Warning } from '@element-plus/icons-vue'
import { articles, categories } from '../data/articles'
import { useArticleActions, useTheme, useUser } from '../store'

const router = useRouter()
const { isLiked, toggleLike, isFavorited, toggleFavorite, getFavoriteArticles } = useArticleActions()
const { isDark } = useTheme()
const { isLoggedIn } = useUser()

// 登录对话框相关
const showLoginDialog = ref(false)
const openLoginDialog = () => {
  showLoginDialog.value = true
}

const searchKeyword = ref('')
const currentPage = ref(1)
const pageSize = ref(9)
const selectedCategory = ref('')
const sortBy = ref('latest')
const chartPeriod = ref('week')
const tags = ref(['JavaScript', 'Vue3', 'React', 'TypeScript', 'Node.js', 'CSS', '性能优化', '架构设计'])

const viewsChartRef = ref(null)
const categoryChartRef = ref(null)
const topArticlesChartRef = ref(null)
const activityChartRef = ref(null)

let viewsChart = null
let categoryChart = null
let topArticlesChart = null
let activityChart = null

const filteredArticles = computed(() => {
  // 创建数组副本，避免修改原始数据
  let result = [...articles]

  if (selectedCategory.value) {
    result = result.filter(a => a.category === selectedCategory.value)
  }

  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(article => 
      article.title.toLowerCase().includes(keyword) ||
      article.summary.toLowerCase().includes(keyword) ||
      article.category.toLowerCase().includes(keyword)
    )
  }

  // 排序前先创建副本
  if (sortBy.value === 'latest') {
    result = result.sort((a, b) => new Date(b.publishTime) - new Date(a.publishTime))
  } else if (sortBy.value === 'views') {
    result = result.sort((a, b) => b.views - a.views)
  } else if (sortBy.value === 'likes') {
    result = result.sort((a, b) => b.likes - a.likes)
  }

  return result
})

const paginatedArticles = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredArticles.value.slice(start, end)
})

const hotArticles = computed(() => {
  return articles.slice(0, 5)
})

const favoriteArticles = computed(() => {
  return getFavoriteArticles(articles)
})

const selectCategory = (category) => {
  selectedCategory.value = category
}

const handleSearch = () => {
  currentPage.value = 1
}

const handleSizeChange = (val) => {
  pageSize.value = val
}

const handlePageChange = (val) => {
  currentPage.value = val
  window.scrollTo({ top: 400, behavior: 'smooth' })
}

const handleLike = (id) => {
  if (!isLoggedIn()) {
    ElMessage.warning('请先登录后再点赞')
    openLoginDialog()
    return
  }
  const liked = toggleLike(id)
  ElMessage.success(liked ? '点赞成功！' : '已取消点赞')
}

const handleFavorite = (id) => {
  if (!isLoggedIn()) {
    ElMessage.warning('请先登录后再收藏')
    openLoginDialog()
    return
  }
  const favorited = toggleFavorite(id)
  ElMessage.success(favorited ? '收藏成功！' : '已取消收藏')
}

const goToArticle = (id) => {
  router.push(`/article/${id}`)
}

const goToLogin = () => {
  showLoginDialog.value = false
  // 触发全局登录对话框
  window.dispatchEvent(new CustomEvent('show-login-dialog'))
}

const searchByTag = (tag) => {
  searchKeyword.value = tag
  handleSearch()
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

const getChartColors = () => {
  return {
    text: isDark.value ? '#e5eaf3' : '#303133',
    textSecondary: isDark.value ? '#a3a6ad' : '#909399',
    border: isDark.value ? '#3d3d3d' : '#ebeef5',
    line: isDark.value ? '#5470c6' : '#409eff',
    categoryColors: ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272', '#fc8452', '#9a60b4'],
    bg: isDark.value ? '#1a1a2e' : '#ffffff'
  }
}

const initCharts = () => {
  const colors = getChartColors()

  if (viewsChartRef.value) {
    viewsChart = echarts.init(viewsChartRef.value)
    const weekData = chartPeriod.value === 'week' 
      ? [120, 132, 101, 134, 90, 230, 210]
      : chartPeriod.value === 'month'
        ? [820, 932, 901, 934, 1290, 1330, 1320, 1230, 1450, 1200, 1100, 1050]
        : [420, 532, 601, 734, 890, 1030, 1120, 950, 850, 750, 650, 550]
    const monthLabels = chartPeriod.value === 'week'
      ? ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
      : chartPeriod.value === 'month'
        ? Array.from({length: 7}, (_, i) => `${i + 1}日`)
        : ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    
    viewsChart.setOption({
      backgroundColor: 'transparent',
      title: { text: '阅读量趋势', left: 'center', textStyle: { color: colors.text, fontSize: 14 } },
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { 
        type: 'category', 
        data: monthLabels,
        axisLine: { lineStyle: { color: colors.border } },
        axisLabel: { color: colors.textSecondary }
      },
      yAxis: { 
        type: 'value',
        axisLine: { lineStyle: { color: colors.border } },
        axisLabel: { color: colors.textSecondary },
        splitLine: { lineStyle: { color: colors.border, type: 'dashed' } }
      },
      series: [{
        data: weekData,
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { color: colors.line, width: 3 },
        itemStyle: { color: colors.line },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(64, 158, 255, 0.4)' },
            { offset: 1, color: 'rgba(64, 158, 255, 0.05)' }
          ])
        }
      }]
    })
  }

  if (categoryChartRef.value) {
    categoryChart = echarts.init(categoryChartRef.value)
    const techCount = articles.filter(a => a.category === '技术').length
    const lifeCount = articles.filter(a => a.category === '生活').length
    
    categoryChart.setOption({
      backgroundColor: 'transparent',
      title: { text: '文章分类', left: 'center', textStyle: { color: colors.text, fontSize: 14 } },
      tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
      series: [{
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '55%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 10, borderColor: colors.bg, borderWidth: 2 },
        label: { show: true, color: colors.text },
        data: [
          { value: techCount, name: '技术', itemStyle: { color: colors.categoryColors[0] } },
          { value: lifeCount, name: '生活', itemStyle: { color: colors.categoryColors[1] } }
        ]
      }]
    })
  }

  if (topArticlesChartRef.value) {
    topArticlesChart = echarts.init(topArticlesChartRef.value)
    const top5 = [...articles].sort((a, b) => b.views - a.views).slice(0, 5)
    
    topArticlesChart.setOption({
      backgroundColor: 'transparent',
      title: { text: '热门文章 TOP5', left: 'center', textStyle: { color: colors.text, fontSize: 14 } },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { 
        type: 'value',
        axisLine: { lineStyle: { color: colors.border } },
        axisLabel: { color: colors.textSecondary },
        splitLine: { lineStyle: { color: colors.border, type: 'dashed' } }
      },
      yAxis: { 
        type: 'category', 
        data: top5.map(a => a.title.slice(0, 8) + '...'),
        axisLine: { lineStyle: { color: colors.border } },
        axisLabel: { color: colors.textSecondary, fontSize: 11 }
      },
      series: [{
        type: 'bar',
        data: top5.map((a, i) => ({
          value: a.views,
          itemStyle: { color: colors.categoryColors[i % 8], borderRadius: [0, 4, 4, 0] }
        })),
        barWidth: '60%'
      }]
    })
  }

  if (activityChartRef.value) {
    activityChart = echarts.init(activityChartRef.value)
    
    activityChart.setOption({
      backgroundColor: 'transparent',
      title: { text: '用户活跃时段', left: 'center', textStyle: { color: colors.text, fontSize: 14 } },
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { 
        type: 'category', 
        data: ['0时', '4时', '8时', '12时', '16时', '20时', '24时'],
        axisLine: { lineStyle: { color: colors.border } },
        axisLabel: { color: colors.textSecondary }
      },
      yAxis: { 
        type: 'value',
        axisLine: { lineStyle: { color: colors.border } },
        axisLabel: { color: colors.textSecondary },
        splitLine: { lineStyle: { color: colors.border, type: 'dashed' } }
      },
      series: [{
        data: [120, 60, 150, 380, 290, 420, 180],
        type: 'bar',
        barWidth: '50%',
        itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' }
        ]), borderRadius: [4, 4, 0, 0] }
      }]
    })
  }
}

const resizeCharts = () => {
  viewsChart?.resize()
  categoryChart?.resize()
  topArticlesChart?.resize()
  activityChart?.resize()
}

watch(chartPeriod, () => {
  initCharts()
})

watch(isDark, () => {
  nextTick(() => {
    initCharts()
  })
})

onMounted(() => {
  nextTick(() => {
    initCharts()
  })
  window.addEventListener('resize', resizeCharts)
})

onUnmounted(() => {
  viewsChart?.dispose()
  categoryChart?.dispose()
  topArticlesChart?.dispose()
  activityChart?.dispose()
  window.removeEventListener('resize', resizeCharts)
})
</script>

<style scoped>
.hero {
  text-align: center;
  padding: 48px 20px;
  background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-color) 100%);
  border-radius: 16px;
  margin-bottom: 24px;
}

.hero h1 {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-color);
  margin-bottom: 12px;
}

.hero p {
  font-size: 18px;
  color: var(--text-secondary);
}

.stats-section {
  margin-bottom: 24px;
}

.stats-card {
  background: var(--card-bg);
  border-radius: 16px;
  padding: 24px;
  border: 1px solid var(--border-color);
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.stat-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0;
}

.charts-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.chart-wrapper {
  background: var(--bg-secondary);
  border-radius: 12px;
  padding: 16px;
  min-height: 280px;
}

.chart {
  width: 100%;
  height: 100%;
  min-height: 250px;
}

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 12px;
}

.category-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tab {
  padding: 8px 20px;
  border: none;
  background: var(--bg-secondary);
  color: var(--text-color);
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.tab:hover {
  background: var(--primary-color);
  color: white;
}

.tab.active {
  background: var(--primary-color);
  color: white;
}

.sort-select {
  width: 140px;
}

.search-section {
  margin-bottom: 24px;
}

.search-bar {
  max-width: 600px;
  margin: 0 auto;
}

.search-bar :deep(.el-input__wrapper) {
  border-radius: 24px;
  padding: 4px 16px;
}

.main-content {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 32px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.section-header h2 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-color);
}

.article-count {
  color: var(--text-secondary);
  font-size: 14px;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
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
  height: 160px;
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

.favorite-btn.active {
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
  background: none;
  border: none;
  cursor: pointer;
}

.stat-item .el-icon {
  font-size: 14px;
}

.like-btn {
  transition: all 0.3s;
}

.like-btn:hover {
  color: #f56c6c;
}

.like-btn.liked {
  color: #f56c6c;
}

.favorite-btn {
  transition: all 0.3s;
}

.favorite-btn:hover {
  color: #f56c6c;
}

.favorite-btn.active {
  color: #f56c6c;
}

.pagination-wrapper {
  margin-top: 40px;
  display: flex;
  justify-content: center;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar-section {
  background: var(--card-bg);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid var(--border-color);
}

.sidebar-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 16px;
}

.sidebar-title .el-icon {
  color: var(--primary-color);
}

.hot-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hot-item {
  display: flex;
  gap: 12px;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: background 0.3s;
}

.hot-item:hover {
  background: var(--bg-secondary);
}

.hot-rank {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
  background: #909399;
}

.hot-info h4 {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.hot-views {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-secondary);
}

.tags-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  padding: 6px 12px;
  background: var(--bg-secondary);
  color: var(--text-color);
  border-radius: 16px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s;
}

.tag:hover {
  background: var(--primary-color);
  color: white;
}

.favorites-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.favorite-item {
  display: flex;
  gap: 12px;
  align-items: center;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: background 0.3s;
}

.favorite-item:hover {
  background: var(--bg-secondary);
}

.favorite-item img {
  width: 48px;
  height: 36px;
  border-radius: 4px;
  object-fit: cover;
}

.favorite-item span {
  font-size: 13px;
  color: var(--text-color);
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-list-enter-active,
.article-list-leave-active {
  transition: all 0.4s ease;
}

.article-list-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.article-list-leave-to {
  opacity: 0;
  transform: scale(0.9);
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

@media (max-width: 1200px) {
  .charts-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 1024px) {
  .main-content {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: none;
  }

  .articles-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .charts-container {
    grid-template-columns: 1fr;
  }

  .chart-wrapper {
    min-height: 220px;
  }
}

@media (max-width: 640px) {
  .hero h1 {
    font-size: 28px;
  }

  .hero p {
    font-size: 16px;
  }

  .filter-bar {
    flex-direction: column;
    align-items: flex-start;
  }

  .articles-grid {
    grid-template-columns: 1fr;
  }

  .card-image {
    height: 140px;
  }
}
</style>
