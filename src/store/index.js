import { reactive, watch, computed, toRefs } from 'vue'

const THEME_KEY = 'blog-theme'
const LIKES_KEY = 'blog-likes'
const FAVORITES_KEY = 'blog-favorites'
const USER_KEY = 'blog-user'

const GUEST_USER_ID = 'guest'

const state = reactive({
  isDark: localStorage.getItem(THEME_KEY) === 'dark',
  comments: JSON.parse(localStorage.getItem('blog-comments') || '[]'),
  userLikes: JSON.parse(localStorage.getItem(LIKES_KEY) || '{}'),
  userFavorites: JSON.parse(localStorage.getItem(FAVORITES_KEY) || '{}'),
  user: JSON.parse(localStorage.getItem(USER_KEY) || 'null')
})

watch(() => state.userLikes, (val) => {
  localStorage.setItem(LIKES_KEY, JSON.stringify(val))
}, { deep: true })

watch(() => state.userFavorites, (val) => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(val))
}, { deep: true })

const getCurrentUserId = () => {
  return state.user ? String(state.user.id) : GUEST_USER_ID
}

const ensureUserData = (userId) => {
  if (!state.userLikes[userId]) {
    state.userLikes[userId] = {}
  }
  if (!state.userFavorites[userId]) {
    state.userFavorites[userId] = []
  }
}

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
  const currentUserId = computed(() => getCurrentUserId())
  
  const isLiked = (articleId) => {
    const userId = getCurrentUserId()
    ensureUserData(userId)
    return state.userLikes[userId][articleId] || false
  }

  const toggleLike = (articleId) => {
    const userId = getCurrentUserId()
    ensureUserData(userId)
    state.userLikes[userId][articleId] = !state.userLikes[userId][articleId]
    localStorage.setItem(LIKES_KEY, JSON.stringify(state.userLikes))
    return state.userLikes[userId][articleId]
  }

  const isFavorited = (articleId) => {
    const userId = getCurrentUserId()
    ensureUserData(userId)
    return state.userFavorites[userId].includes(articleId)
  }

  const toggleFavorite = (articleId) => {
    const userId = getCurrentUserId()
    ensureUserData(userId)
    const index = state.userFavorites[userId].indexOf(articleId)
    if (index > -1) {
      state.userFavorites[userId].splice(index, 1)
    } else {
      state.userFavorites[userId].push(articleId)
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.userFavorites))
    return isFavorited(articleId)
  }

  const getFavoriteArticles = (articles) => {
    const userId = getCurrentUserId()
    ensureUserData(userId)
    return articles.filter(a => state.userFavorites[userId].includes(a.id))
  }

  return {
    userLikes: state.userLikes,
    userFavorites: state.userFavorites,
    currentUserId,
    isLiked,
    toggleLike,
    isFavorited,
    toggleFavorite,
    getFavoriteArticles
  }
}

const loginDialogState = reactive({
  show: false
})

export function useUser() {
  const login = (userData) => {
    state.user = userData
    localStorage.setItem(USER_KEY, JSON.stringify(userData))
  }

  const logout = () => {
    state.user = null
    localStorage.removeItem(USER_KEY)
  }

  const isLoggedIn = computed(() => {
    return state.user !== null
  })

  const showLoginDialog = () => {
    loginDialogState.show = true
  }

  const hideLoginDialog = () => {
    loginDialogState.show = false
  }

  const userRef = computed(() => state.user)

  return {
    user: userRef,
    login,
    logout,
    isLoggedIn,
    loginDialogState,
    showLoginDialog,
    hideLoginDialog
  }
}

export default state
