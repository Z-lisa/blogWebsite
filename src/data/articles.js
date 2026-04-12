export const articles = [
  {
    id: 1,
    title: 'Vue3 组合式API完全指南',
    author: '张伟',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zw',
    publishTime: '2026-04-10',
    cover: 'https://picsum.photos/seed/vue3/800/400',
    summary: '深入解析Vue3组合式API的使用方法，包括ref、reactive、computed等核心函数的详细用法和最佳实践。',
    content: `<h2>Vue3 组合式API完全指南</h2>
<p>Vue3 引入了组合式API，这是一种全新的代码组织方式，让我们可以更灵活地组织组件逻辑。</p>
<h3>1. ref 和 reactive</h3>
<p><code>ref</code> 用于创建响应式的原始类型值，而 <code>reactive</code> 用于创建响应式的对象。</p>
<pre><code>import { ref, reactive } from 'vue'

const count = ref(0)
const state = reactive({
  name: 'Vue',
  version: 3
})</code></pre>
<h3>2. computed 计算属性</h3>
<p>计算属性基于响应式依赖进行缓存，只在相关响应式依赖变化时重新计算。</p>
<h3>3. watch 监听器</h3>
<p>watch 用于监听响应式数据的变化，执行相应的副作用。</p>
<h3>4. 生命周期钩子</h3>
<p>组合式API提供了对应的生命周期钩子：onMounted、onUpdated、onUnmounted等。</p>
<p>组合式API的优势在于：</p>
<ul>
<li>更好的逻辑复用</li>
<li>更清晰的代码组织</li>
<li>更好的TypeScript支持</li>
<li>更灵活的代码拆分</li>
</ul>
<p>通过合理使用组合式API，我们可以编写出更加清晰、可维护的Vue应用。</p>`,
    category: '技术',
    views: 1523,
    likes: 89
  },
  {
    id: 2,
    title: 'JavaScript ES2024新特性详解',
    author: '李明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lm',
    publishTime: '2026-04-09',
    cover: 'https://picsum.photos/seed/js2024/800/400',
    summary: '全面介绍JavaScript ES2024新增的语言特性，包括Records & Tuples、Pipeline Operator等重磅更新。',
    content: `<h2>JavaScript ES2024新特性详解</h2>
<p>ECMAScript 2024为JavaScript带来了许多令人兴奋的新特性，让我们一起来了解它们。</p>
<h3>1. Records & Tuples</h3>
<p>Records和Tuples是新的原生数据结构，它们与普通对象和数组类似，但有以下区别：</p>
<ul>
<li>是不可变的</li>
<li>使用 === 进行值比较</li>
<li>可以嵌套使用</li>
</ul>
<h3>2. Pipeline Operator (|>)</h3>
<p>管道操作符允许我们链式调用函数，使代码更具可读性。</p>
<pre><code>const result = value
  |> double
  |> add(10)
  |> square;</code></pre>
<h3>3. Array.prototype.toSorted()</h3>
<p>返回一个新的排序数组，而不修改原数组。</p>
<h3>4. Object.groupBy() 和 Map.groupBy()</h3>
<p>根据回调函数对数组或可迭代对象进行分组。</p>
<p>这些新特性使得JavaScript更加强大和易用，建议在现代项目中使用。</p>`,
    category: '技术',
    views: 2341,
    likes: 156
  },
  {
    id: 3,
    title: '前端性能优化十大技巧',
    author: '王芳',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wf',
    publishTime: '2026-04-08',
    cover: 'https://picsum.photos/seed/performance/800/400',
    summary: '分享前端性能优化的实战经验，从加载速度、渲染性能到用户体验，全方位提升网站性能。',
    content: `<h2>前端性能优化十大技巧</h2>
<p>性能优化是前端开发中的重要课题，本文将分享十个实用的优化技巧。</p>
<h3>1. 代码分割与懒加载</h3>
<p>使用动态导入和路由懒加载，只加载必要的代码。</p>
<h3>2. 图片优化</h3>
<ul>
<li>使用WebP格式</li>
<li>实施响应式图片</li>
<li>使用图片懒加载</li>
</ul>
<h3>3. 使用CDN</h3>
<p>将静态资源部署到CDN，减少服务器负载，加快访问速度。</p>
<h3>4. 减少重排重绘</h3>
<p>使用transform和opacity进行动画，避免触发重排。</p>
<h3>5. 使用缓存</h3>
<p>合理使用浏览器缓存和Service Worker。</p>
<h3>6. 优化CSS选择器</h3>
<p>避免使用通配符和深度选择器。</p>
<h3>7. 减少DOM操作</h3>
<p>使用文档片段批量操作DOM。</p>
<h3>8. 使用Web Workers</h3>
<p>将耗时计算移到Web Worker中执行。</p>
<h3>9. 开启Gzip压缩</h3>
<p>服务器开启Gzip压缩，减小传输文件大小。</p>
<h3>10. 监控性能指标</h3>
<p>使用Lighthouse和Web Vitals监控性能。</p>`,
    category: '技术',
    views: 3892,
    likes: 234
  },
  {
    id: 4,
    title: 'TypeScript高级类型编程',
    author: '刘洋',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ly',
    publishTime: '2026-04-07',
    cover: 'https://picsum.photos/seed/typescript/800/400',
    summary: '深入讲解TypeScript高级类型，包括条件类型、映射类型、模板字面量类型等高级特性。',
    content: `<h2>TypeScript高级类型编程</h2>
<p>TypeScript的高级类型系统是其最强大的特性之一，本文将深入讲解这些高级类型。</p>
<h3>1. 条件类型</h3>
<pre><code>type IsString&lt;T&gt; = T extends string ? true : false;</code></pre>
<h3>2. 映射类型</h3>
<pre><code>type Readonly&lt;T&gt; = {
  readonly [P in keyof T]: T[P];
};</code></pre>
<h3>3. 模板字面量类型</h3>
<pre><code>type EventName = 'click' | 'focus' | 'blur';
type Handler = \`on\${Capitalize&lt;EventName&gt;}\`;
// 结果: "onClick" | "onFocus" | "onBlur"</code></pre>
<h3>4. 分布式条件类型</h3>
<p>当条件类型的泛型参数是联合类型时，会自动进行分布式计算。</p>
<h3>5. 关键字推理</h3>
<p>使用infer关键字在条件类型中推断类型。</p>
<h3>6. 工具类型</h3>
<p>TypeScript内置了许多实用的工具类型：Partial、Required、Pick、Omit等。</p>
<p>掌握这些高级类型，可以编写出更加类型安全的代码。</p>`,
    category: '技术',
    views: 1876,
    likes: 112
  },
  {
    id: 5,
    title: 'CSS Grid布局完全掌握',
    author: '陈静',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cj',
    publishTime: '2026-04-06',
    cover: 'https://picsum.photos/seed/cssgrid/800/400',
    summary: '从基础到进阶，全面掌握CSS Grid布局系统，包含大量实用案例和响应式设计技巧。',
    content: `<h2>CSS Grid布局完全掌握</h2>
<p>CSS Grid是一个强大的二维布局系统，让我们能够轻松创建复杂的网页布局。</p>
<h3>1. 基础概念</h3>
<ul>
<li>容器（Grid Container）</li>
<li>项目（Grid Item）</li>
<li>轨道（Grid Track）</li>
<li>单元格（Grid Cell）</li>
<li>区域（Grid Area）</li>
</ul>
<h3>2. 定义网格</h3>
<pre><code>.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto 1fr auto;
  gap: 20px;
}</code></pre>
<h3>3. 网格区域</h3>
<pre><code>.container {
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
}</code></pre>
<h3>4. 响应式布局</h3>
<p>结合媒体查询和minmax()函数创建响应式网格。</p>
<h3>5. 自动化对齐</h3>
<p>使用justify-items、align-items、justify-content等属性进行对齐。</p>
<p>CSS Grid是现代网页布局的首选方案，值得深入学习。</p>`,
    category: '技术',
    views: 2156,
    likes: 145
  },
  {
    id: 6,
    title: 'Node.js异步编程精要',
    author: '赵强',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zq',
    publishTime: '2026-04-05',
    cover: 'https://picsum.photos/seed/nodejs/800/400',
    summary: '深入理解Node.js异步编程模型，包括Promise、async/await、事件循环等核心概念。',
    content: `<h2>Node.js异步编程精要</h2>
<p>异步编程是Node.js的核心，理解它对于构建高效的Node.js应用至关重要。</p>
<h3>1. 事件循环</h3>
<p>Node.js的事件循环包含多个阶段：timers、pending callbacks、idle/prepare、poll、check、close callbacks。</p>
<h3>2. Promise</h3>
<pre><code>const promise = new Promise((resolve, reject) => {
  // 异步操作
  if (success) {
    resolve(result);
  } else {
    reject(error);
  }
});</code></pre>
<h3>3. async/await</h3>
<p>async/await是Promise的语法糖，让异步代码看起来像同步代码。</p>
<h3>4. 并行与串行</h3>
<p>使用Promise.all()并行执行多个异步任务，使用await串行执行。</p>
<h3>5. 错误处理</h3>
<p>掌握try/catch和Promise.catch的正确使用方式。</p>
<h3>6. 性能考虑</h3>
<ul>
<li>避免在循环中进行异步操作</li>
<li>合理使用Promise.all()和Promise.allSettled()</li>
<li>注意内存泄漏问题</li>
</ul>`,
    category: '技术',
    views: 1987,
    likes: 134
  },
  {
    id: 7,
    title: 'React Hooks最佳实践',
    author: '孙莉',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sl',
    publishTime: '2026-04-04',
    cover: 'https://picsum.photos/seed/reacthooks/800/400',
    summary: '总结React Hooks的使用经验和最佳实践，包括自定义Hooks的创建和性能优化技巧。',
    content: `<h2>React Hooks最佳实践</h2>
<p>React Hooks彻底改变了React组件的开发方式，以下是一些最佳实践。</p>
<h3>1. 规则与限制</h3>
<ul>
<li>只在顶层调用Hooks</li>
<li>只在React函数中调用Hook</li>
<li>保持Hooks调用顺序一致</li>
</ul>
<h3>2. useState最佳实践</h3>
<pre><code>// 使用函数式更新
setCount(prev => prev + 1);

// 多个状态分组
const [state, setState] = useState({ count: 0, name: '' });</code></pre>
<h3>3. useEffect最佳实践</h3>
<ul>
<li>明确依赖数组</li>
<li>使用useEffect清理函数</li>
<li>避免不必要的effect</li>
</ul>
<h3>4. 自定义Hooks</h3>
<p>提取可复用的逻辑到自定义Hooks中。</p>
<h3>5. useMemo和useCallback</h3>
<p>用于性能优化，避免不必要的重渲染。</p>
<h3>6. useRef</h3>
<p>用于访问DOM和存储可变值。</p>
<p>遵循这些最佳实践可以编写更加健壮的React应用。</p>`,
    category: '技术',
    views: 2654,
    likes: 178
  },
  {
    id: 8,
    title: 'Web安全实战指南',
    author: '周杰',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zj',
    publishTime: '2026-04-03',
    cover: 'https://picsum.photos/seed/websecurity/800/400',
    summary: '详细介绍常见Web安全漏洞及防护措施，包括XSS、CSRF、SQL注入等安全最佳实践。',
    content: `<h2>Web安全实战指南</h2>
<p>Web安全是每个开发者都必须关注的话题，本文介绍常见漏洞及防护方法。</p>
<h3>1. XSS（跨站脚本攻击）</h3>
<p>防护措施：</p>
<ul>
<li>对用户输入进行转义</li>
<li>使用Content Security Policy</li>
<li>使用HTTP-only Cookie</li>
</ul>
<h3>2. CSRF（跨站请求伪造）</h3>
<p>防护措施：</p>
<ul>
<li>使用CSRF Token</li>
<li>验证Referer头</li>
<li>使用SameSite Cookie</li>
</ul>
<h3>3. SQL注入</h3>
<p>防护措施：</p>
<ul>
<li>使用参数化查询</li>
<li>输入验证</li>
<li>最小权限原则</li>
</ul>
<h3>4. 密码安全</h3>
<ul>
<li>使用bcrypt等强哈希算法</li>
<li>添加盐值</li>
<li>实施密码强度要求</li>
</ul>
<h3>5. HTTPS</h3>
<p>启用HTTPS，使用HSTS，使用安全TLS配置。</p>
<p>安全无小事，务必重视每一个细节。</p>`,
    category: '技术',
    views: 3245,
    likes: 212
  },
  {
    id: 9,
    title: '微前端架构设计与实践',
    author: '吴磊',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wl',
    publishTime: '2026-04-02',
    cover: 'https://picsum.photos/seed/microfrontend/800/400',
    summary: '探索微前端架构的多种实现方式，包括Module Federation、qiankun等主流方案对比。',
    content: `<h2>微前端架构设计与实践</h2>
<p>微前端是将微服务理念应用于前端的一种架构模式，本文介绍其设计要点和实践方案。</p>
<h3>1. 为什么需要微前端</h3>
<ul>
<li>大型项目协同开发</li>
<li>技术栈升级</li>
<li>独立部署</li>
<li>团队自治</li>
</ul>
<h3>2. 实现方案</h3>
<h4>2.1 iframe</h4>
<p>简单但体验差，不推荐生产使用。</p>
<h4>2.2 Web Components</h4>
<p>原生标准，但学习曲线较陡。</p>
<h4>2.3 Module Federation</h4>
<p>Webpack 5提供的原生方案，支持运行时加载。</p>
<h4>2.4 qiankun</h4>
<p>基于single-spa的成熟方案，文档完善。</p>
<h3>3. 核心挑战</h3>
<ul>
<li>应用通信</li>
<li>样式隔离</li>
<li>公共依赖管理</li>
<li>版本管理</li>
</ul>
<h3>4. 设计原则</h3>
<ul>
<li>独立开发、独立部署</li>
<li>明确边界</li>
<li>渐进式迁移</li>
</ul>`,
    category: '技术',
    views: 2876,
    likes: 189
  },
  {
    id: 10,
    title: 'GraphQL与RESTful对比分析',
    author: '郑雪',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zx',
    publishTime: '2026-04-01',
    cover: 'https://picsum.photos/seed/graphql/800/400',
    summary: '深入对比GraphQL和RESTful API的优缺点，帮助你在项目中做出正确的技术选择。',
    content: `<h2>GraphQL与RESTful对比分析</h2>
<p>API设计是现代应用开发的重要决策，本文对比两种主流方案。</p>
<h3>1. RESTful回顾</h3>
<p>REST是一种架构风格，使用HTTP方法定义操作：</p>
<ul>
<li>GET - 读取</li>
<li>POST - 创建</li>
<li>PUT - 更新</li>
<li>DELETE - 删除</li>
</ul>
<h3>2. GraphQL介绍</h3>
<p>GraphQL是一种查询语言，允许客户端精确指定需要的数据。</p>
<h3>3. 对比分析</h3>
<table>
<tr><th>特性</th><th>RESTful</th><th>GraphQL</th></tr>
<tr><td>数据获取</td><td>固定端点</td><td>按需获取</td></tr>
<tr><td>请求次数</td><td>多次</td><td>单次</td></tr>
<tr><td>版本控制</td><td>URL版本</td><td>Schema演化</td></tr>
<tr><td>学习曲线</td><td>较低</td><td>较高</td></tr>
</table>
<h3>4. 选择建议</h3>
<ul>
<li>移动端优先 → GraphQL</li>
<li>简单CRUD → RESTful</li>
<li>团队熟悉度</li>
<li>现有技术栈</li>
</ul>
<h3>5. 实际应用</h3>
<p>很多大型公司（如Facebook、GitHub）都在使用GraphQL。</p>`,
    category: '技术',
    views: 1654,
    likes: 98
  },
  {
    id: 11,
    title: 'Docker容器化部署实战',
    author: '林涛',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lt',
    publishTime: '2026-03-31',
    cover: 'https://picsum.photos/seed/docker/800/400',
    summary: '手把手教你使用Docker进行前端应用容器化部署，包含Dockerfile编写和Docker Compose使用。',
    content: `<h2>Docker容器化部署实战</h2>
<p>Docker是现代应用部署的重要工具，本文介绍前端应用的容器化方案。</p>
<h3>1. Docker基础</h3>
<ul>
<li>镜像（Image）</li>
<li>容器（Container）</li>
<li>仓库（Repository）</li>
</ul>
<h3>2. Dockerfile编写</h3>
<pre><code>FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=0 /dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]</code></pre>
<h3>3. Docker Compose</h3>
<pre><code>version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:80"
  api:
    build: ./api
    ports:
      - "3001:3000"</code></pre>
<h3>4. 最佳实践</h3>
<ul>
<li>使用多阶段构建减小镜像体积</li>
<li>使用.dockerignore文件</li>
<li>合理使用层缓存</li>
<li>不以root用户运行</li>
</ul>
<h3>5. 部署流程</h3>
<p>开发 → 构建 → 测试 → 推送镜像 → 部署到服务器</p>`,
    category: '技术',
    views: 2123,
    likes: 156
  },
  {
    id: 12,
    title: 'Vue响应式原理深度解析',
    author: '黄敏',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hm',
    publishTime: '2026-03-30',
    cover: 'https://picsum.photos/seed/vue-reactivity/800/400',
    summary: '深入理解Vue3响应式系统的实现原理，包括Proxy、Reflect、Effect等核心概念。',
    content: `<h2>Vue响应式原理深度解析</h2>
<p>Vue的响应式系统是其核心特性，本文深入解析其实现原理。</p>
<h3>1. 响应式基本概念</h3>
<p>响应式系统包含三个部分：</p>
<ul>
<li>Reactive：让对象变为响应式</li>
<li>Effect：副作用函数</li>
<li>Trigger：触发更新</li>
</ul>
<h3>2. Proxy与Reflect</h3>
<p>Vue3使用Proxy代理对象，使用Reflect进行反射操作。</p>
<pre><code>const handler = {
  get(target, key, receiver) {
    track(target, key)
    return Reflect.get(target, key, receiver)
  },
  set(target, key, value, receiver) {
    trigger(target, key, value)
    return Reflect.set(target, key, value, receiver)
  }
}</code></pre>
<h3>3. 依赖收集</h3>
<p>在getter中收集依赖，建立target-key-effect的映射关系。</p>
<h3>4. 触发更新</h3>
<p>在setter中查找依赖，触发相应的effect执行。</p>
<h3>5. 计算属性</h3>
<p>计算属性使用懒加载和缓存机制。</p>
<h3>6. watch实现</h3>
<p>watch本质是对effect的封装，支持立即执行和深度监听。</p>`,
    category: '技术',
    views: 3456,
    likes: 267
  },
  {
    id: 13,
    title: '清晨瑜伽：唤醒身心活力的10个体式',
    author: '林悦',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lyue',
    publishTime: '2026-04-11',
    cover: 'https://picsum.photos/seed/yoga/800/400',
    summary: '分享一套适合早晨练习的瑜伽序列，帮助你唤醒身体、提升精力，以最佳状态迎接新的一天。',
    content: `<h2>清晨瑜伽：唤醒身心活力的10个体式</h2>
<p>清晨练习瑜伽可以帮助我们唤醒身体，提升精力，以更好的状态面对一天的工作和生活。</p>
<h3>1. 猫牛式（Marjaryasana-Bitilasana）</h3>
<p>四肢着地，交替拱背和塌腰，激活脊柱。</p>
<h3>2. 下犬式（Adho Mukha Svanasana）</h3>
<p>身体呈V字型，拉伸腿部和手臂。</p>
<h3>3. 战士一式（Virabhadrasana I）</h3>
<p>前腿弯曲，后腿伸直，双手举过头顶，增强腿部力量。</p>
<h3>4. 战士二式（Virabhadrasana II）</h3>
<p>双腿打开与肩同宽，双臂侧平举，增强耐力和专注力。</p>
<h3>5. 三角式（Trikonasana）</h3>
<p>身体侧弯用手触碰小腿，拉伸侧腰和腿部。</p>
<h3>6. 桥式（Setu Bandhasana）</h3>
<p>仰卧抬臀，强化背部和臀部肌肉。</p>
<h3>7. 坐姿前屈（Paschimottanasana）</h3>
<p>坐姿向前折叠，拉伸腿部和背部。</p>
<h3>8. 仰卧扭转（Supta Matsyendrasana）</h3>
<p>仰卧腿倒向一侧，促进消化和脊柱灵活性。</p>
<h3>9. 婴儿式（Balasana）</h3>
<p>放松体式，让身体得到休息。</p>
<h3>10. 冥想坐姿（Sukhasana）</h3>
<p>简易坐姿进行冥想，让内心平静。</p>
<p>练习建议：每个体式保持5-8个呼吸，总时长约20-30分钟。</p>`,
    category: '生活',
    views: 1876,
    likes: 145
  },
  {
    id: 14,
    title: '五分钟快手早餐，一周不重样',
    author: '王晓',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wx',
    publishTime: '2026-04-09',
    cover: 'https://picsum.photos/seed/breakfast/800/400',
    summary: '分享7款简单美味的快手早餐方案，让你在忙碌的早晨也能享受营养均衡的美食。',
    content: `<h2>五分钟快手早餐，一周不重样</h2>
<p>早餐是一天中最重要的一餐，但很多人因为时间紧张而忽略了它。今天分享7款5分钟快手早餐。</p>
<h3>周一：鸡蛋三明治</h3>
<p>吐司夹煎蛋+生菜+番茄酱，简单快捷，营养丰富。</p>
<h3>周二：燕麦水果杯</h3>
<p>燕麦杯+酸奶+水果+坚果，方便又健康。</p>
<h3>周三：煎饼果子</h3>
<p>面粉+鸡蛋+葱花+火腿肠，快速卷起就能吃。</p>
<h3>周四：吐司披萨</h3>
<p>吐司+番茄酱+芝士+配料，烤箱或平底锅都能做。</p>
<h3>周五：Smoothie碗</h3>
<p>香蕉+蓝莓+牛奶+燕麦，打成糊状超美味。</p>
<h3>周六：葱油拌面</h3>
<p>挂面+葱油+酱油+葱花，中国胃的最爱。</p>
<h3>周日：开放式三明治</h3>
<p>法棍+各种topping，自由搭配创意无限。</p>
<h3>小贴士：</h3>
<ul>
<li>前一晚准备好食材</li>
<li>使用多功能小家电提高效率</li>
<li>批量处理食材（如煮鸡蛋）</li>
</ul>`,
    category: '生活',
    views: 2345,
    likes: 189
  },
  {
    id: 15,
    title: '极简主义：我的一年物质减法',
    author: '陈子墨',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=czm',
    publishTime: '2026-04-07',
    cover: 'https://picsum.photos/seed/minimalism/800/400',
    summary: '分享我践行极简主义一年的真实体验，物品减少了70%，但生活质量反而提升了。',
    content: `<h2>极简主义：我的一年物质减法</h2>
<p>一年前，我决定开始极简主义生活。一年后，我的物品减少了70%，但生活质量和幸福感却提升了。</p>
<h3>为什么要极简？</h3>
<p>我发现自己被物质所累：整理房间浪费时间、找不到想要的东西、买了不需要的东西...</p>
<h3>我的极简法则</h3>
<h4>1. 一进一出</h4>
<p>买一件新的，必须处理一件旧的。</p>
<h4>2. 等待期</h4>
<p>想买的東西先加入购物车，30天后再决定是否真的需要。</p>
<h4>3. 情感价值</h4>
<p>只保留有实际用途或情感价值的物品。</p>
<h3>我的改变</h3>
<ul>
<li>衣服从100件减到30件</li>
<li>书籍处理了80%</li>
<li>卸载了大部分购物APP</li>
<li>每天少花1小时整理</li>
</ul>
<h3>极简后的感受</h3>
<p>更清楚自己想要什么，注意力更集中，焦虑感减少，有更多时间做真正重要的事。</p>`,
    category: '生活',
    views: 1567,
    likes: 234
  },
  {
    id: 16,
    title: '城市徒步指南：发现身边的美',
    author: '赵云',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zyun',
    publishTime: '2026-04-05',
    cover: 'https://picsum.photos/seed/hiking/800/400',
    summary: '不需要远行，在熟悉的城市里也能发现意想不到的美。分享城市徒步的技巧和宝藏路线。',
    content: `<h2>城市徒步指南：发现身边的美</h2>
<p>很多人觉得旅行才是探索的开始，其实只要用心观察，熟悉的城市里也藏着无数惊喜。</p>
<h3>城市徒步的魅力</h3>
<ul>
<li>零成本，随时出发</li>
<li>深度了解居住的城市</li>
<li>比开车更健康，比打车更有趣</li>
<li>偶遇有趣的店铺和陌生人</li>
</ul>
<h3>徒步准备</h3>
<ul>
<li>舒适的步行鞋</li>
<li>防晒措施</li>
<li>足够的水</li>
<li>充电宝</li>
<li>一颗好奇的心</li>
</ul>
<h3>推荐路线类型</h3>
<h4>1. 历史老街</h4>
<p>每座城市都有一条老街，藏着城市的记忆。</p>
<h4>2. 艺术涂鸦墙</h4>
<p>城市的角落藏着艺术家的创作。</p>
<h4>3. 公园湖泊</h4>
<p>自然永远是放松的好去处。</p>
<h4>4. 老市场</h4>
<p>烟火气最浓的地方，感受城市脉搏。</p>
<h3>我的私藏建议</h3>
<p>周末早起一小时，用脚步丈量这座城市，你会有全新的发现。</p>`,
    category: '生活',
    views: 1234,
    likes: 98
  },
  {
    id: 17,
    title: '高效学习：我的时间管理秘诀',
    author: '马超',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mc',
    publishTime: '2026-04-02',
    cover: 'https://picsum.photos/seed/study/800/400',
    summary: '从拖延症晚期到高效达人，分享我是如何通过时间管理实现学习和工作效率双提升的。',
    content: `<h2>高效学习：我的时间管理秘诀</h2>
<p>曾经的我是个严重的拖延症患者，现在却能在相同的时间内完成两倍的工作。分享我的蜕变经验。</p>
<h3>核心方法：番茄工作法</h3>
<p>25分钟专注工作 + 5分钟休息，4个周期后长休息15-30分钟。</p>
<h3>我的每日时间块</h3>
<ul>
<li>6:00-8:00：最难的工作（写作、学习新技能）</li>
<li>9:00-12:00：常规工作（处理邮件、会议）</li>
<li>14:00-17:00：创意工作（思考、策划）</li>
<li>19:00-21:00：放松和兴趣时间</li>
</ul>
<h3>对抗拖延的技巧</h3>
<h4>1. 两分钟法则</h4>
<p>如果一件事2分钟内能做完，马上做。</p>
<h4>2. 拆分任务</h4>
<p>大任务拆成小步骤，降低心理负担。</p>
<h4>3. 奖励机制</h4>
<p>完成目标后给自己小奖励。</p>
<h3>工具推荐</h3>
<ul>
<li>Todoist：任务管理</li>
<li>Notion：知识库</li>
<li>Forest：专注计时</li>
</ul>`,
    category: '生活',
    views: 2876,
    likes: 267
  },
  {
    id: 18,
    title: '咖啡品鉴：在家也能喝出仪式感',
    author: '苏瑾',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sj',
    publishTime: '2026-03-31',
    cover: 'https://picsum.photos/seed/coffee/800/400',
    summary: '从咖啡豆选购到冲泡技巧，手把手教你提升居家咖啡体验，在家也能享受精品咖啡。',
    content: `<h2>咖啡品鉴：在家也能喝出仪式感</h2>
<p>作为一个咖啡爱好者，我在家研究了各种冲泡方式。这份指南帮助你在家也能享受咖啡馆级别的体验。</p>
<h3>咖啡豆选购指南</h3>
<ul>
<li>看烘焙日期：优选2周内烘焙的</li>
<li>看产地：埃塞俄比亚酸、哥伦比亚均衡、巴西坚果</li>
<li>看处理方式：水洗更干净，日晒更丰富</li>
</ul>
<h3>冲泡方式对比</h3>
<h4>1. 手冲</h4>
<p>最推荐入门，风味清晰，操作简单。</p>
<h4>2. 法压壶</h4>
<p>醇厚度高，适合重口味。</p>
<h4>3. 冷萃</h4>
<p>耗时但口感顺滑，适合夏天。</p>
<h4>4. 摩卡壶</h4>
<p>意式风格，浓郁提神。</p>
<h3>品鉴步骤</h3>
<ol>
<li>闻干香</li>
<li>注水闻湿香</li>
<li>小口品尝</li>
<li>感受回甘</li>
</ol>
<h3>进阶配件</h3>
<p>磨豆机（手摇）、温度计、电子秤、分享杯...</p>`,
    category: '生活',
    views: 1654,
    likes: 134
  }
]

export const categories = ['技术', '生活']
