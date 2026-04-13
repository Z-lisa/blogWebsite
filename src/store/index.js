import { reactive, watch, computed } from 'vue'

const THEME_KEY = 'blog-theme'
const USER_KEY = 'blog-user'

const getUserStorageKey = (key) => {
  const user = JSON.parse(localStorage.getItem(USER_KEY) || 'null')
  return user ? `${key}_${user.id}` : `${key}_guest`
}

const loadUserData = () => {
  const likesKey = getUserStorageKey('blog-likes')
  const favoritesKey = getUserStorageKey('blog-favorites')
  return {
    likes: JSON.parse(localStorage.getItem(likesKey) || '{}'),
    favorites: JSON.parse(localStorage.getItem(favoritesKey) || '[]')
  }
}

const state = reactive({
  isDark: localStorage.getItem(THEME_KEY) === 'dark',
  comments: JSON.parse(localStorage.getItem('blog-comments') || '[]'),
  likes: {},
  favorites: [],
  user: JSON.parse(localStorage.getItem(USER_KEY) || 'null')
})

const refreshUserData = () => {
  const userData = loadUserData()
  state.likes = userData.likes
  state.favorites = userData.favorites
}

refreshUserData()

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
  const saveLikes = () => {
    const likesKey = getUserStorageKey('blog-likes')
    localStorage.setItem(likesKey, JSON.stringify(state.likes))
  }

  const saveFavorites = () => {
    const favoritesKey = getUserStorageKey('blog-favorites')
    localStorage.setItem(favoritesKey, JSON.stringify(state.favorites))
  }

  const isLiked = (articleId) => {
    return state.likes[articleId] || false
  }

  const toggleLike = (articleId) => {
    state.likes[articleId] = !state.likes[articleId]
    saveLikes()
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
    saveFavorites()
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
    refreshUserData()
  }

  const logout = () => {
    state.user = null
    localStorage.removeItem(USER_KEY)
    refreshUserData()
  }

  const isLoggedIn = () => {
    return state.user !== null
  }

  return {
    user: computed(() => state.user),
    login,
    logout,
    isLoggedIn
  }
}

export default state
