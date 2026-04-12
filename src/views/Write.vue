<template>
  <div class="write-page">
    <div class="page-header">
      <h1>写博客</h1>
      <p>分享你的知识和经验</p>
    </div>

    <div class="write-form">
      <el-form :model="form" label-position="top">
        <el-form-item label="文章标题" required>
          <el-input 
            v-model="form.title" 
            placeholder="请输入文章标题"
            maxlength="100"
            show-word-limit
            size="large"
          />
        </el-form-item>

        <el-form-item label="文章分类" required>
          <el-select v-model="form.category" placeholder="请选择分类" size="large">
            <el-option label="技术" value="技术" />
            <el-option label="生活" value="生活" />
          </el-select>
        </el-form-item>

        <el-form-item label="文章封面">
          <div class="cover-upload">
            <img v-if="form.cover" :src="form.cover" class="cover-preview" />
            <div v-else class="cover-placeholder">
              <el-icon><Picture /></el-icon>
              <span>点击上传封面</span>
            </div>
            <input type="text" v-model="form.cover" placeholder="输入封面图片URL" class="cover-url-input" />
          </div>
        </el-form-item>

        <el-form-item label="文章简介" required>
          <el-input 
            v-model="form.summary" 
            type="textarea"
            :rows="3"
            placeholder="请输入文章简介"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="文章内容" required>
          <div class="editor-toolbar">
            <el-button-group>
              <el-button size="small" @click="insertTag('h2')">H2</el-button>
              <el-button size="small" @click="insertTag('h3')">H3</el-button>
              <el-button size="small" @click="insertTag('strong')">加粗</el-button>
              <el-button size="small" @click="insertTag('code')">代码</el-button>
              <el-button size="small" @click="insertTag('ul')">列表</el-button>
              <el-button size="small" @click="insertTag('a')">链接</el-button>
              <el-button size="small" @click="insertTag('img')">图片</el-button>
            </el-button-group>
          </div>
          <el-input 
            v-model="form.content" 
            type="textarea"
            :rows="20"
            placeholder="请输入文章内容，支持HTML格式..."
          />
        </el-form-item>

        <el-form-item label="标签">
          <div class="tags-input">
            <el-tag
              v-for="(tag, index) in form.tags"
              :key="index"
              closable
              @close="removeTag(index)"
              class="tag-item"
            >
              {{ tag }}
            </el-tag>
            <el-input
              v-if="showTagInput"
              ref="tagInputRef"
              v-model="tagInput"
              size="small"
              @keyup.enter="addTag"
              @blur="addTag"
              class="tag-input"
            />
            <el-button v-else size="small" @click="showTagInput = true">
              + 添加标签
            </el-button>
          </div>
        </el-form-item>

        <div class="form-actions">
          <el-button @click="handleSaveDraft">保存草稿</el-button>
          <el-button type="primary" @click="handlePublish">发布文章</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Picture } from '@element-plus/icons-vue'
import { useUser } from '../store'

const router = useRouter()
const { user } = useUser()

const showTagInput = ref(false)
const tagInput = ref('')
const tagInputRef = ref(null)

const form = ref({
  title: '',
  category: '',
  cover: '',
  summary: '',
  content: '',
  tags: []
})

const removeTag = (index) => {
  form.value.tags.splice(index, 1)
}

const addTag = () => {
  if (tagInput.value.trim()) {
    if (!form.value.tags.includes(tagInput.value.trim())) {
      form.value.tags.push(tagInput.value.trim())
    }
  }
  tagInput.value = ''
  showTagInput.value = false
}

const insertTag = (tag) => {
  const textarea = document.querySelector('.write-form textarea')
  if (!textarea) return

  const start = textarea.selectionStart
  const end = textarea.selectionEnd
  const text = form.value.content
  const selectedText = text.substring(start, end)

  let insertText = ''
  switch (tag) {
    case 'h2':
      insertText = `<h2>${selectedText || '标题'}</h2>`
      break
    case 'h3':
      insertText = `<h3>${selectedText || '小标题'}</h3>`
      break
    case 'strong':
      insertText = `<strong>${selectedText || '加粗文字'}</strong>`
      break
    case 'code':
      insertText = `<code>${selectedText || '代码'}</code>`
      break
    case 'ul':
      insertText = `<ul>\n  <li>${selectedText || '列表项'}</li>\n</ul>`
      break
    case 'a':
      insertText = `<a href="#">${selectedText || '链接文字'}</a>`
      break
    case 'img':
      insertText = `<img src="${selectedText || 'https://picsum.photos/800/400'}" alt="图片" />`
      break
  }

  form.value.content = text.substring(0, start) + insertText + text.substring(end)
  
  nextTick(() => {
    textarea.focus()
    textarea.setSelectionRange(start + insertText.length, start + insertText.length)
  })
}

const handleSaveDraft = () => {
  if (!form.value.title) {
    ElMessage.warning('请输入文章标题')
    return
  }
  
  const drafts = JSON.parse(localStorage.getItem('blog-drafts') || '[]')
  const draft = {
    id: Date.now(),
    ...form.value,
    author: user.value?.name || '匿名',
    authorAvatar: user.value?.avatar || '',
    publishTime: new Date().toISOString().split('T')[0],
    views: 0,
    likes: 0,
    status: 'draft'
  }
  drafts.push(draft)
  localStorage.setItem('blog-drafts', JSON.stringify(drafts))
  
  ElMessage.success('草稿已保存')
}

const handlePublish = () => {
  if (!form.value.title) {
    ElMessage.warning('请输入文章标题')
    return
  }
  if (!form.value.category) {
    ElMessage.warning('请选择文章分类')
    return
  }
  if (!form.value.summary) {
    ElMessage.warning('请输入文章简介')
    return
  }
  if (!form.value.content) {
    ElMessage.warning('请输入文章内容')
    return
  }

  const articles = JSON.parse(localStorage.getItem('blog-articles') || '[]')
  const newArticle = {
    id: Date.now(),
    ...form.value,
    author: user.value?.name || '匿名',
    authorAvatar: user.value?.avatar || '',
    publishTime: new Date().toISOString().split('T')[0],
    views: 0,
    likes: 0,
    status: 'published'
  }
  articles.unshift(newArticle)
  localStorage.setItem('blog-articles', JSON.stringify(articles))
  
  ElMessage.success('文章发布成功！')
  router.push('/')
}
</script>

<style scoped>
.write-page {
  max-width: 900px;
  margin: 0 auto;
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

.write-form {
  background: var(--card-bg);
  border-radius: 16px;
  padding: 32px;
  border: 1px solid var(--border-color);
}

.write-form :deep(.el-form-item__label) {
  font-weight: 600;
  color: var(--text-color);
}

.cover-upload {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cover-preview {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}

.cover-placeholder {
  width: 100%;
  height: 200px;
  border: 2px dashed var(--border-color);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s;
}

.cover-placeholder:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.cover-placeholder .el-icon {
  font-size: 40px;
}

.cover-url-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: var(--bg-color);
  color: var(--text-color);
  font-size: 14px;
}

.cover-url-input:focus {
  outline: none;
  border-color: var(--primary-color);
}

.editor-toolbar {
  margin-bottom: 12px;
}

.tags-input {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tag-item {
  margin: 0;
}

.tag-input {
  width: 120px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--border-color);
}

@media (max-width: 640px) {
  .write-form {
    padding: 20px;
  }

  .page-header h1 {
    font-size: 24px;
  }
}
</style>
