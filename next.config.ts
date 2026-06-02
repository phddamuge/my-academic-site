import type { NextConfig } from "next";

/**
 * Next.js 配置
 * - output: 'export' → 静态导出，兼容 GitHub Pages
 * - basePath → 替换为你的 GitHub 仓库名，例如 '/my-academic-site'
 * - images.unoptimized → GitHub Pages 不支持 Next.js Image Optimization API
 *
 * 部署前请将 NEXT_PUBLIC_BASE_PATH 环境变量设置为仓库名（见 .github/workflows/deploy.yml）
 * 如果是 username.github.io 根域名部署，请将 NEXT_PUBLIC_BASE_PATH 留空。
 */
const REPO_NAME = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: REPO_NAME,
  assetPrefix: REPO_NAME ? `${REPO_NAME}/` : "",
  images: {
    unoptimized: true,
  },
  trailingSlash: true, // GitHub Pages 需要尾部斜杠以正确解析多页面路由
};

export default nextConfig;
