# Personal Academic Website

极简学术风格个人主页，基于 **Next.js 16 + Tailwind CSS v4**，支持静态导出到 **GitHub Pages**。

## 📋 功能特性

- 🌓 明/暗主题切换
- 📱 完全响应式（移动端友好）
- ⚡ 静态生成（SSG），无服务器依赖
- 📄 多页面结构：About / News / Publications / Experience / Sitemap

## 🚀 快速开始

```bash
npm install   # 安装依赖
npm run dev   # 本地开发 → http://localhost:3000
npm run build # 构建静态文件到 out/
```

## ✏️ 内容填充指南

所有内容集中在 data/ 目录，无需修改页面代码：

| 文件 | 说明 |
|------|------|
| data/profile.ts | 姓名、身份、简介、社交链接 |
| data/news.ts | 最新动态列表 |
| data/publications.ts | 论文列表（含 BibTeX） |
| data/experience.ts | 实习/工作/教育经历 |

将个人照片命名为 photo.jpg 放入 public/ 目录即可。

## 🌐 部署到 GitHub Pages

### Step 1：修改仓库名

编辑 .github/workflows/deploy.yml，将下面这行改为你的实际仓库名（不含斜杠）：

```yaml
NEXT_PUBLIC_BASE_PATH: /my-academic-site  # ← 改为你的仓库名
```

### Step 2：推送到 GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 3：启用 GitHub Pages

仓库 → Settings → Pages → Source: gh-pages 分支 / root

Actions 自动构建完成后（约 1-2 分钟），访问：

https://YOUR_USERNAME.github.io/YOUR_REPO

## 📁 项目结构

```
my-academic-site/
├── app/                      # 页面路由
│   ├── layout.tsx
│   ├── page.tsx              # About Me
│   ├── news/page.tsx
│   ├── publications/page.tsx
│   ├── experience/page.tsx
│   └── sitemap/page.tsx
├── components/               # 共享组件
├── data/                     # ← 在这里填写你的内容
├── public/photo.jpg          # ← 替换为你的照片
└── .github/workflows/deploy.yml  # CI/CD
```

## 🛠 Tech Stack

Next.js 16 · Tailwind CSS v4 · next-themes · lucide-react
