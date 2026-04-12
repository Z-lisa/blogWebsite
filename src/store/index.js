import { reactive, watch } from 'vue'

const THEME_KEY = 'blog-theme'
const LIKES_KEY = 'blog-likes'
const FAVORITES_KEY = 'blog-favorites'
const USER_KEY = 'blog-user'

const state = reactive({
  isDark: localStorage.getItem(THEME_KEY) === 'dark',
  comments: JSON.parse(localStorage.getItem('blog-comments') || '[]'),
  likes: JSON.parse(localStorage.getItem(LIKES_KEY) || '{}'),
  favorites: JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]'),
  user: JSON.parse(localStorage.getItem(USER_KEY) || 'null')
})

watch(() => state.isDark, (isDark) => {
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light')
  document.documentElement.classList.toggle('dark', isDark)
}, { immediate: true })

export function useTheme() {
  const toggleTheme = () => {
    state.isDark = !state.isDark
  }

  return {
    isDark: state.isDark,
    toggleTheme
  }
}

export function useComments() {
  const addComment = (articleId, comment) => {
    const newComment = {
      id: Date.now(),
      articleId,
      ...comment,
      time: new Date().toLocaleString('zh-CN')
    }
    state.comments.push(newComment)
    saveComments()
    return newComment
  }

  const getComments = (articleId) => {
    return state.comments.filter(c => c.articleId === articleId)
  }

  const saveComments = () => {
    localStorage.setItem('blog-comments', JSON.stringify(state.comments))
  }

  const clearComments = () => {
    state.comments = []
    localStorage.removeItem('blog-comments')
  }

  return {
    comments: state.comments,
    addComment,
    getComments,
    clearComments
  }
}

export function useArticleActions() {
  const isLiked = (articleId) => {
    return state.likes[articleId] || false
  }

  const toggleLike = (articleId) => {
    state.likes[articleId] = !state.likes[articleId]
    localStorage.setItem(LIKES_KEY, JSON.stringify(state.likes))
    return state.likes[articleId]
  }

  const isFavorited = (articleId) => {
    return state.favorites.includes(articleId)
  }

  const toggleFavorite = (articleId) => {
    const index = state.favorites.indexOf(articleId)
    if (index > -1) {
      state.favorites.splice(index, 1)
    } else {
      state.favorites.push(articleId)
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites))
    return isFavorited(articleId)
  }

  const getFavoriteArticles = (articles) => {
    return articles.filter(a => state.favorites.includes(a.id))
  }

  return {
    likes: state.likes,
    favorites: state.favorites,
    isLiked,
    toggleLike,
    isFavorited,
    toggleFavorite,
    getFavoriteArticles
  }
}

export function useUser() {
  const login = (userData) => {
    state.user = userData
    localStorage.setItem(USER_KEY, JSON.stringify(userData))
  }

  const logout = () => {
    state.user = null
    localStorage.removeItem(USER_KEY)
  }

  const isLoggedIn = () => {
    return state.user !== null
  }

  return {
    user: state.user,
    login,
    logout,
    isLoggedIn
  }
}

export default state
