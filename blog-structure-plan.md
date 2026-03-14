# 博客项目目录结构规划与实施方案

**生成时间**: 2026-03-14
**预估复杂度**: 中

## 项目概述
使用 Astro 框架构建现代化的静态博客，支持 Markdown/MDX 编写，输出高性能静态网站。

## Sprint 1: 项目初始化与基础目录结构
**目标**: 初始化 Astro 项目并建立基础目录结构
**验证方式**: 项目能正常运行开发服务器

### Task 1.1: 初始化 Astro 项目
- **位置**: `/Volumes/work/Project/blog/`
- **描述**: 使用 Astro CLI 初始化项目
- **命令**: `npm create astro@latest`
- **依赖**: 无
- **接受标准**: 项目初始化成功，生成基础文件
- **验证**: `npm run dev` 能正常启动

### Task 1.2: 创建内容目录结构
- **位置**: `src/content/`
- **描述**: 创建文章组织目录
- **目录结构**:
  ```
  src/content/
  ├── posts/          # 已发布文章
  ├── drafts/         # 草稿文章
  └── pages/          # 独立页面（关于、联系等）
  ```
- **依赖**: Task 1.1
- **接受标准**: 目录创建完成
- **验证**: `ls -la src/content/`

### Task 1.3: 创建配置文件
- **位置**: 项目根目录
- **描述**: 配置 astro.config.mjs 和其他必要配置
- **文件**:
  - `astro.config.mjs` - Astro 主配置
  - `tailwind.config.mjs` - 样式配置（如需要）
  - `.gitignore` - Git 忽略规则
- **依赖**: Task 1.1
- **接受标准**: 配置文件正确设置

## Sprint 2: 内容管理与元数据配置
**目标**: 建立内容集合和元数据系统
**验证方式**: 能正确读取和渲染文章

### Task 2.1: 配置内容集合
- **位置**: `src/content/config.ts`
- **描述**: 定义文章 Schema，包含字段：
  - title (标题)
  - description (描述/摘要)
  - pubDate (发布日期)
  - updatedDate (更新日期，可选)
  - author (作者)
  - tags (标签数组)
  - series (系列，可选)
  - draft (是否为草稿)
  - cover (封面图，可选)
- **依赖**: Task 1.2
- **接受标准**: Schema 定义正确

### Task 2.2: 创建示例文章模板
- **位置**: `src/content/drafts/hello-world.md`
- **描述**: 创建示例文章，展示元数据使用
- **依赖**: Task 2.1
- **接受标准**: 示例文章包含完整元数据

### Task 2.3: 创建独立页面
- **位置**: `src/content/pages/`
- **描述**: 创建关于、联系等独立页面
- **文件**:
  - `about.md` - 关于页面
  - `contact.md` - 联系页面
- **依赖**: Task 1.2
- **接受标准**: 页面文件创建完成

## Sprint 3: 布局与组件
**目标**: 创建页面布局和可复用组件
**验证方式**: 页面能正确渲染

### Task 3.1: 创建基础布局
- **位置**: `src/layouts/`
- **描述**: 创建页面布局组件
- **文件**:
  - `BaseLayout.astro` - 基础布局（包含 head、导航、footer）
  - `PostLayout.astro` - 文章详情页布局
  - `PageLayout.astro` - 独立页面布局
- **依赖**: Task 2.1
- **接受标准**: 布局组件能正确渲染

### Task 3.2: 创建可复用组件
- **位置**: `src/components/`
- **描述**: 创建可复用的 UI 组件
- **文件**:
  - `Header.astro` - 头部导航
  - `Footer.astro` - 页脚
  - `PostCard.astro` - 文章卡片（列表页）
  - `TagList.astro` - 标签列表
  - `SeriesNav.astro` - 系列导航
- **依赖**: Task 3.1
- **接受标准**: 组件能正确导入使用

## Sprint 4: 页面路由与功能
**目标**: 创建各个页面路由
**验证方式**: 所有页面能正常访问

### Task 4.1: 创建首页
- **位置**: `src/pages/index.astro`
- **描述**: 博客首页，显示最新文章列表
- **依赖**: Task 3.2
- **接受标准**: 首页能显示文章列表

### Task 4.2: 创建文章详情页
- **位置**: `src/pages/posts/[slug].astro`
- **描述**: 动态路由渲染文章详情
- **依赖**: Task 3.2
- **接受标准**: 文章能正确渲染

### Task 4.3: 创建标签页
- **位置**: `src/pages/tags/[tag].astro` 和 `src/pages/tags/index.astro`
- **描述**: 按标签筛选文章
- **依赖**: Task 4.1
- **接受标准**: 标签筛选功能正常

### Task 4.4: 创建系列页面
- **位置**: `src/pages/series/[series].astro`
- **描述**: 按系列组织文章
- **依赖**: Task 4.1
- **接受标准**: 系列导航功能正常

## Sprint 5: 辅助工具与脚本
**目标**: 创建辅助脚本和工具
**验证方式**: 脚本能正常运行

### Task 5.1: 创建文章生成脚本
- **位置**: `scripts/new-post.js`
- **描述**: CLI 工具快速创建新文章
- **功能**:
  - 交互式输入标题、标签等
  - 自动生成 frontmatter
  - 创建到 drafts 目录
- **依赖**: 无
- **接受标准**: 脚本能正常运行并创建文章

### Task 5.2: 创建发布脚本
- **位置**: `scripts/publish.js`
- **描述**: 将文章从 drafts 移动到 posts
- **依赖**: Task 5.1
- **接受标准**: 发布功能正常

### Task 5.3: 创建 GitHub Actions 部署配置
- **位置**: `.github/workflows/deploy.yml`
- **描述**: 自动部署到 GitHub Pages
- **依赖**: 无
- **接受标准**: CI/CD 配置正确

## Sprint 6: 样式与优化
**目标**: 添加样式和性能优化
**验证方式**: 视觉美观，性能良好

### Task 6.1: 配置 Tailwind CSS
- **位置**: 项目配置文件
- **描述**: 集成 Tailwind CSS 用于样式
- **依赖**: Task 1.1
- **接受标准**: Tailwind 能正常使用

### Task 6.2: 添加暗色模式
- **位置**: `src/layouts/BaseLayout.astro`, `src/styles/global.css`
- **描述**: 实现暗色/亮色主题切换
- **依赖**: Task 6.1
- **接受标准**: 主题切换功能正常

### Task 6.3: 配置图片优化
- **位置**: `astro.config.mjs`, `public/images/`
- **描述**: 配置 Astro 图片优化
- **依赖**: Task 1.1
- **接受标准**: 图片能正确优化加载

## 测试策略
- **Sprint 1**: 验证 `npm run dev` 能启动，无报错
- **Sprint 2**: 验证内容集合能正确解析
- **Sprint 3-4**: 验证所有页面路由能正常访问
- **Sprint 5**: 验证脚本功能正常
- **Sprint 6**: 验证样式正确，性能良好

## 潜在风险与注意事项
1. **Astro 版本**: 确保使用最新稳定版
2. **Node 版本**: 需要 Node.js 18+
3. **路径问题**: Windows/macOS/Linux 路径兼容性
4. **部署平台**: 提前确认部署目标（GitHub Pages/Vercel/Netlify 等）
5. **图片存储**: 考虑使用外部图床或本地存储策略

## 回滚计划
- 所有更改使用 Git 版本控制
- 重要节点创建 tag
- 如需要回滚，使用 `git reset` 或 `git checkout`
