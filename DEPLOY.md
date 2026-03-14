# GitHub Pages 部署指南

## 部署步骤

### 1. 创建 GitHub 仓库

```bash
# 在项目目录初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: Astro blog setup"

# 添加远程仓库（替换 your-username 和 repo-name）
git remote add origin https://github.com/your-username/repo-name.git

# 推送
git push -u origin main
```

### 2. 配置 GitHub Pages

1. 打开 GitHub 仓库页面 → **Settings** → **Pages**
2. 在 **Build and deployment** 下：
   - **Source**: 选择 "GitHub Actions"

### 3. 更新 Astro 配置（根据仓库类型）

编辑 `astro.config.mjs`：

#### 情况 A：用户/组织站点
如果仓库名为 `your-username.github.io`：
```javascript
site: 'https://your-username.github.io',
// 不需要 base 配置
```

#### 情况 B：项目站点
如果仓库名为 `repo-name`：
```javascript
site: 'https://your-username.github.io',
base: '/repo-name',
```

### 4. 触发部署

推送配置更改后，部署会自动触发：

```bash
git add .
git commit -m "Configure GitHub Pages deployment"
git push
```

### 5. 查看部署状态

- 打开 GitHub 仓库 → **Actions** 标签
- 等待 workflow 完成（约 2-3 分钟）
- 完成后访问：
  - 用户站点：`https://your-username.github.io`
  - 项目站点：`https://your-username.github.io/repo-name`

## 配置说明

### 工作流文件 (`.github/workflows/deploy.yml`)

- **触发条件**: push 到 main/master 分支，或手动触发
- **构建步骤**: 
  1. 检出代码
  2. 安装 Node.js 20
  3. 安装依赖 (`npm ci`)
  4. 构建 (`npm run build`)
  5. 部署到 GitHub Pages

### 自定义域名（可选）

1. 在 `public/` 目录下创建 `CNAME` 文件：
   ```
   www.yourdomain.com
   ```

2. 在 DNS 提供商处添加 CNAME 记录：
   - 主机: `www`
   - 指向: `your-username.github.io`

3. 更新 `astro.config.mjs`：
   ```javascript
   site: 'https://www.yourdomain.com',
   ```

## 常见问题

### 部署失败
- 检查 GitHub Actions 日志
- 确保 `astro.config.mjs` 中的 `site` 配置正确
- 确认仓库 Settings → Pages → Source 设置为 "GitHub Actions"

### 样式/资源 404
- 如果是项目站点，确保配置了 `base: '/repo-name'`
- 检查 `dist/` 目录中的文件是否正确生成

### 更新后未生效
- GitHub Pages 有缓存，可能需要几分钟刷新
- 检查仓库的 Actions 页面确认最新部署已完成
