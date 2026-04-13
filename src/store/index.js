import { reactive, watch, computed } from 'vue'

const THEME_KEY = 'blog-theme'
const LIKES_KEY = 'blog-likes'
const FAVORITES_KEY = 'blog-favorites'
const USER_KEY = 'blog-user'
const USER_LIKES_PREFIX = 'blog-likes-'
const USER_FAVORITES_PREFIX = 'blog-favorites-'
const USER_COMMENTS_PREFIX = 'blog-comments-'

const state = reactive({
  isDark: localStorage.getItem(THEME_KEY) === 'dark',
  user: JSON.parse(localStorage.getItem(USER_KEY) || 'null')
})

// 获取当前用户相关的存储key
const getUserLikesKey = () => {
  return state.user ? `${USER_LIKES_PREFIX}${state.user.id}` : LIKES_KEY
}

const getUserFavoritesKey = () => {
  return state.user ? `${USER_FAVORITES_PREFIX}${state.user.id}` : FAVORITES_KEY
}

const getUserCommentsKey = () => {
  return state.user ? `${USER_COMMENTS_PREFIX}${state.user.id}` : 'blog-comments'
}

// 用户隔离的状态
const userState = reactive({
  likes: JSON.parse(localStorage.getItem(getUserLikesKey()) || '{}'),
  favorites: JSON.parse(localStorage.getItem(getUserFavoritesKey()) || '[]'),
  comments: JSON.parse(localStorage.getItem(getUserCommentsKey()) || '[]')
})

// 监听用户变化，切换数据
watch(() => state.user, (newUser, oldUser) => {
  // 保存旧用户的数据
  if (oldUser) {
    localStorage.setItem(`${USER_LIKES_PREFIX}${oldUser.id}`, JSON.stringify(userState.likes))
    localStorage.setItem(`${USER_FAVORITES_PREFIX}${oldUser.id}`, JSON.stringify(userState.favorites))
    localStorage.setItem(`${USER_COMMENTS_PREFIX}${oldUser.id}`, JSON.stringify(userState.comments))
  }
  
  // 加载新用户的数据
  const likesKey = newUser ? `${USER_LIKES_PREFIX}${newUser.id}` : LIKES_KEY
  const favoritesKey = newUser ? `${USER_FAVORITES_PREFIX}${newUser.id}` : FAVORITES_KEY
  const commentsKey = newUser ? `${USER_COMMENTS_PREFIX}${newUser.id}` : 'blog-comments'
  
  userState.likes = JSON.parse(localStorage.getItem(likesKey) || '{}')
  userState.favorites = JSON.parse(localStorage.getItem(favoritesKey) || '[]')
  userState.comments = JSON.parse(localStorage.getItem(commentsKey) || '[]')
}, { immediate: true })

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
    userState.comments.push(newComment)
    saveComments()
    return newComment
  }

  const getComments = (articleId) => {
    return userState.comments.filter(c => c.articleId === articleId)
  }

  const saveComments = () => {
    localStorage.setItem(getUserCommentsKey(), JSON.stringify(userState.comments))
  }

  const clearComments = () => {
    userState.comments = []
    localStorage.removeItem(getUserCommentsKey())
  }

  return {
    comments: computed(() => userState.comments),
    addComment,
    getComments,
    clearComments
  }
}

export function useArticleActions() {
  const isLiked = (articleId) => {
    return userState.likes[articleId] || false
  }

  const toggleLike = (articleId) => {
    userState.likes[articleId] = !userState.likes[articleId]
    localStorage.setItem(getUserLikesKey(), JSON.stringify(userState.likes))
    return userState.likes[articleId]
  }

  const isFavorited = (articleId) => {
    return userState.favorites.includes(articleId)
  }

  const toggleFavorite = (articleId) => {
    const index = userState.favorites.indexOf(articleId)
    if (index > -1) {
      userState.favorites.splice(index, 1)
    } else {
      userState.favorites.push(articleId)
    }
    localStorage.setItem(getUserFavoritesKey(), JSON.stringify(userState.favorites))
    return isFavorited(articleId)
  }

  const getFavoriteArticles = (articles) => {
    return articles.filter(a => userState.favorites.includes(a.id))
  }

  return {
    likes: computed(() => userState.likes),
    favorites: computed(() => userState.favorites),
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
    user: computed(() => state.user),
    login,
    logout,
    isLoggedIn
  }
}

export default state
