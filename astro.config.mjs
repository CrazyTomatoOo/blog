import { defineConfig } from 'astro/config';

// GitHub Pages 配置
// 1. 如果是用户/组织站点 (username.github.io)，site 设置为 'https://username.github.io'
// 2. 如果是项目站点 (username.github.io/repo-name)，site 设置为 'https://username.github.io'，base 设置为 '/repo-name'

const site = process.env.SITE_URL || 'https://your-username.github.io';
// 如果是项目站点，取消下面这行的注释并修改为你的仓库名
// const base = '/your-repo-name';

export default defineConfig({
  site,
  // base: base,
  output: 'static',
  integrations: [],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
  vite: {
    optimizeDeps: {
      exclude: ['@resvg/resvg-js'],
    },
  },
});
