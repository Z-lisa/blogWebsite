# 博客天地 - Vue3 博客系统

<div align="center">

![Vue](https://img.shields.io/badge/Vue-3.4.21-4FC08D?logo=vue.js)
![Vite](https://img.shields.io/badge/Vite-5.1.6-646CFF?logo=vite)
![Element Plus](https://img.shields.io/badge/Element_Plus-2.6.1-409EFF?logo=element)
![ECharts](https://img.shields.io/badge/ECharts-5.5.0-AA344D?logo=apache-echarts)

一个基于 Vue3 + Vite 的现代化博客系统

[在线演示](#) · [功能特性](#-功能特性) · [快速开始](#-快速开始)

</div>

---

## 📖 项目简介

博客天地是一个纯前端架构的现代化博客/新闻资讯网站。采用 Vue3 Composition API、Element Plus 组件库和 ECharts 数据可视化，具有美观的 UI 设计、完整的博客功能和丰富的交互体验。无需后端，所有数据存储在 LocalStorage，开箱即用。

## ✨ 功能特性

### 🏠 首页
- ✅ 文章列表卡片展示
- ✅ ECharts 数据图表（阅读量趋势、文章分类、热门文章、用户活跃时段）
- ✅ 分类筛选（技术/生活）
- ✅ 多种排序（最新/最多阅读/最多点赞）
- ✅ 实时搜索
- ✅ 分页功能
- ✅ 热门标签
- ✅ 侧边栏（热门文章、标签云、收藏）

### 📝 文章
- ✅ 文章详情页
- ✅ 点赞功能（♥️/♡）
- ✅ 收藏功能（⭐️/☆）
- ✅ 评论功能
- ✅ 分享功能

### 📚 收藏夹
- ✅ 收藏列表
- ✅ 取消收藏
- ✅ 空状态提示

### ✍️ 创作
- ✅ 写博客（富文本编辑器）
- ✅ 保存草稿
- ✅ 发布文章

### 👤 用户
- ✅ 登录功能
- ✅ 演示账号一键登录
- ✅ 自动生成头像
- ✅ 用户中心
- ✅ 退出登录

### 🎨 体验
- ✅ 暗黑模式
- ✅ 响应式设计
- ✅ 流畅动画
- ✅ 友好提示

## 🛠️ 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue | 3.4.21 | Composition API |
| Vite | 5.1.6 | 构建工具 |
| Vue Router | 4.3.0 | 路由管理 |
| Element Plus | 2.6.1 | UI 组件库 |
| ECharts | 5.5.0 | 数据可视化 |
| Icons | 2.3.1 | 图标库 |

## 📁 项目结构

```
blog-website/
├── src/
│   ├── data/              # 模拟数据
│   │   └── articles.js    # 18 篇文章数据
│   ├── store/             # 状态管理
│   │   └── index.js       # Theme/User/Comments/Actions
│   ├── views/             # 页面组件
│   │   ├── Home.vue       # 首页（含图表）
│   │   ├── Article.vue    # 文章详情
│   │   ├── Favorites.vue  # 收藏列表
│   │   ├── Write.vue      # 写博客
│   │   └── Contribute.vue # 投稿
│   ├── router/            # 路由配置
│   │   └── index.js
│   ├── styles/            # 全局样式
│   │   └── main.css
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 快速开始

### 环境要求
- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 📊 功能演示

### 登录
1. 点击右上角"登录"按钮
2. 点击"使用演示账号"自动填充：
   - 用户名：`demo_user`
   - 密码：`123456`
3. 或自定义用户名密码
4. 登录后显示头像和用户中心

### 核心交互
| 功能 | 操作 |
|------|------|
| 浏览文章 | 点击文章卡片查看详情 |
| 点赞 | 点击 ♥️/♡ 按钮 |
| 收藏 | 点击 ⭐️/☆ 按钮 |
| 搜索 | 输入关键词实时搜索 |
| 筛选 | 点击分类标签 |
| 排序 | 选择排序方式 |
| 写博客 | 登录后点击"写博客" |
| 收藏列表 | 点击导航栏"收藏夹" |
| 切换主题 | 右上角主题按钮 |

## 📝 模拟数据

内置 **18 篇** 文章：
- **技术类**（12 篇）：Vue、React、TypeScript、Node.js、性能优化、架构设计
- **生活类**（6 篇）：瑜伽、旅行、美食、阅读、时间管理、摄影

每篇文章包含：标题、作者、封面图、简介、内容、分类、阅读量、点赞数。

## 🎨 主题变量

```css
/* 浅色主题 */
--primary-color: #409eff
--bg-color: #ffffff
--bg-secondary: #f5f7fa
--text-color: #303133
--text-secondary: #606266
--border-color: #dcdfe6
--card-bg: #ffffff

/* 深色主题 */
--primary-color: #409eff
--bg-color: #141414
--bg-secondary: #1d1d1d
--text-color: #e5e5e5
--text-secondary: #a3a3a3
--border-color: #303030
--card-bg: #1d1d1d
```

## 🔧 配置

### Vite 配置 (vite.config.js)
```javascript
export default {
  server: {
    port: 5173,
    open: true
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
}
```

### 路由配置
- `/` - 首页
- `/article/:id` - 文章详情
- `/favorites` - 收藏夹
- `/write` - 写博客
- `/contribute` - 投稿

## 📦 浏览器支持

| 浏览器 | 版本 |
|--------|------|
| Chrome | 最新版 ✅ |
| Firefox | 最新版 ✅ |
| Safari | 最新版 ✅ |
| Edge | 最新版 ✅ |

## 🎯 项目特色

1. **纯前端** - 无需后端，LocalStorage 存储
2. **响应式** - 完美适配 PC/平板/手机
3. **数据可视化** - ECharts 图表展示
4. **交互丰富** - 点赞/收藏/评论/搜索/筛选
5. **用户体验** - 流畅动画、友好提示
6. **代码规范** - 模块化、注释清晰

## 📄 License

MIT License

---

<div align="center">

**开发时间**：2026 年  
**作者**：博客天地团队

⭐ 如果这个项目对你有帮助，请给一个 Star！

</div>
