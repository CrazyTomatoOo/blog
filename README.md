# 博客项目

基于 Astro 构建的现代化静态博客。

## 目录结构

```
blog/
├── src/
│   ├── content/           # 博客内容
│   │   ├── config.ts      # 内容集合配置
│   │   ├── drafts/        # 草稿文章
│   │   ├── posts/         # 已发布文章
│   │   └── pages/         # 独立页面（关于、联系等）
│   ├── layouts/           # 页面布局
│   │   ├── BaseLayout.astro
│   │   ├── PostLayout.astro
│   │   └── PageLayout.astro
│   ├── components/        # 可复用组件
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── PostCard.astro
│   │   └── TagList.astro
│   ├── pages/             # 页面路由
│   │   ├── index.astro    # 首页
│   │   ├── posts/         # 文章详情页
│   │   ├── tags/          # 标签页
│   │   ├── about.astro    # 关于页面
│   │   └── contact.astro  # 联系页面
│   └── env.d.ts           # 类型声明
├── public/                # 静态资源
├── scripts/               # 辅助脚本
│   ├── new-post.js        # 创建新文章
│   └── publish.js         # 发布文章
├── package.json
├── astro.config.mjs
├── tsconfig.json
└── .gitignore
```

## 文章元数据

```yaml
---
title: "文章标题"
description: "文章描述/摘要"
pubDate: 2026-03-14
updatedDate: 2026-03-15      # 可选
author: "作者名"
tags: ["tag1", "tag2"]       # 标签数组
series: "系列名称"           # 可选
draft: true                  # 草稿状态
cover: "/images/cover.jpg"   # 可选
---
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 创建新文章
npm run new-post

# 发布文章
npm run publish hello-world.md

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 写作流程

1. **创建草稿**: `npm run new-post` - 交互式创建新文章到 `src/content/drafts/`
2. **编写内容**: 在 Markdown 文件中编写文章
3. **发布**: `npm run publish <filename>` - 将文章移动到 `src/content/posts/`
4. **构建**: `npm run build` - 生成静态网站到 `dist/`
5. **部署**: 将 `dist/` 目录部署到任何静态托管平台

## 部署

### GitHub Pages
1. 将代码推送到 GitHub
2. 在仓库设置中启用 GitHub Pages
3. 选择 GitHub Actions 作为构建源

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
将仓库连接到 Netlify，自动部署。

## 自定义

- **样式**: 修改 `src/layouts/BaseLayout.astro` 中的 CSS 变量
- **布局**: 编辑 `src/layouts/` 下的布局文件
- **组件**: 在 `src/components/` 创建新组件
- **配置**: 修改 `astro.config.mjs` 和 `src/content/config.ts`
