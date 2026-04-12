<template>
  <div class="contribute-page">
    <div class="page-header">
      <h1>投稿中心</h1>
      <p>分享你的原创内容，让更多人看到</p>
    </div>

    <div class="contribute-content">
      <div class="contribute-guide">
        <div class="guide-card">
          <div class="guide-icon">
            <el-icon><EditPen /></el-icon>
          </div>
          <h3>投稿须知</h3>
          <ul>
            <li>必须是原创内容，拒绝抄袭</li>
            <li>内容健康积极，遵守法律法规</li>
            <li>技术类文章需有实际价值</li>
            <li>生活类文章需真实有意义</li>
            <li>配图清晰，文字通顺</li>
          </ul>
        </div>

        <div class="guide-card">
          <div class="guide-icon">
            <el-icon><Document /></el-icon>
          </div>
          <h3>投稿流程</h3>
          <ul>
            <li>填写投稿表单</li>
            <li>提交文章内容</li>
            <li>等待审核（1-3个工作日）</li>
            <li>审核通过后发布</li>
          </ul>
        </div>

        <div class="guide-card">
          <div class="guide-icon">
            <el-icon><Trophy /></el-icon>
          </div>
          <h3>稿费激励</h3>
          <ul>
            <li>优质文章可获得首页推荐</li>
            <li>阅读量高的文章有奖励</li>
            <li>优秀作者可签约成为创作者</li>
            <li>定期举办征文活动</li>
          </ul>
        </div>
      </div>

      <div class="contribute-form">
        <el-form :model="form" label-position="top">
          <h2>投稿表单</h2>
          
          <el-form-item label="您的称呼" required>
            <el-input 
              v-model="form.authorName" 
              placeholder="请输入您的称呼"
            />
          </el-form-item>

          <el-form-item label="联系方式" required>
            <el-input 
              v-model="form.contact" 
              placeholder="邮箱或微信"
            />
          </el-form-item>

          <el-form-item label="文章标题" required>
            <el-input 
              v-model="form.title" 
              placeholder="请输入文章标题"
              maxlength="100"
              show-word-limit
            />
          </el-form-item>

          <el-form-item label="文章分类" required>
            <el-select v-model="form.category" placeholder="请选择分类">
              <el-option label="技术" value="技术" />
              <el-option label="生活" value="生活" />
            </el-select>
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
            <el-input 
              v-model="form.content" 
              type="textarea"
              :rows="15"
              placeholder="请输入文章内容，支持HTML格式..."
            />
          </el-form-item>

          <el-form-item label="封面图片URL">
            <el-input 
              v-model="form.cover" 
              placeholder="请输入封面图片URL"
            />
          </el-form-item>

          <el-form-item label="备注">
            <el-input 
              v-model="form.remark" 
              type="textarea"
              :rows="3"
              placeholder="有什么想对编辑说的吗？"
            />
          </el-form-item>

          <div class="form-actions">
            <el-button type="primary" @click="handleSubmit">提交投稿</el-button>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { EditPen, Document, Trophy } from '@element-plus/icons-vue'
import { useUser } from '../store'

const { user } = useUser()

const form = ref({
  authorName: user.value?.name || '',
  contact: user.value?.email || '',
  title: '',
  category: '',
  summary: '',
  content: '',
  cover: '',
  remark: ''
})

const handleSubmit = () => {
  if (!form.value.authorName) {
    ElMessage.warning('请输入您的称呼')
    return
  }
  if (!form.value.contact) {
    ElMessage.warning('请输入联系方式')
    return
  }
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

  const contributions = JSON.parse(localStorage.getItem('blog-contributions') || '[]')
  const contribution = {
    id: Date.now(),
    ...form.value,
    submitTime: new Date().toLocaleString('zh-CN'),
    status: 'pending'
  }
  contributions.push(contribution)
  localStorage.setItem('blog-contributions', JSON.stringify(contributions))
  
  ElMessage.success('投稿提交成功！请等待审核')
  
  form.value = {
    authorName: user.value?.name || '',
    contact: user.value?.email || '',
    title: '',
    category: '',
    summary: '',
    content: '',
    cover: '',
    remark: ''
  }
}
</script>

<style scoped>
.contribute-page {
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

.contribute-content {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 32px;
}

.contribute-guide {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.guide-card {
  background: var(--card-bg);
  border-radius: 12px;
  padding: 24px;
  border: 1px solid var(--border-color);
}

.guide-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.guide-icon .el-icon {
  font-size: 24px;
  color: white;
}

.guide-card h3 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 12px;
}

.guide-card ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.guide-card li {
  font-size: 13px;
  color: var(--text-secondary);
  padding: 6px 0;
  padding-left: 16px;
  position: relative;
}

.guide-card li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--primary-color);
}

.contribute-form {
  background: var(--card-bg);
  border-radius: 16px;
  padding: 32px;
  border: 1px solid var(--border-color);
}

.contribute-form h2 {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 24px;
}

.contribute-form :deep(.el-form-item__label) {
  font-weight: 500;
  color: var(--text-color);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 24px;
}

@media (max-width: 900px) {
  .contribute-content {
    grid-template-columns: 1fr;
  }

  .contribute-guide {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .guide-card {
    flex: 1;
    min-width: 250px;
  }
}

@media (max-width: 640px) {
  .page-header h1 {
    font-size: 24px;
  }

  .contribute-form {
    padding: 20px;
  }
}
</style>
