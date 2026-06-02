import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";

/**
 * 使用系统字体 stack，避免依赖 Google Fonts 网络请求。
 * Inter 会通过 CSS font-family 降级到系统 UI 字体（macOS/iOS 是 SF Pro，
 * Windows 是 Segoe UI），视觉效果完全符合极简学术风格。
 * 生产部署后如需加载 Inter，可在 globals.css 中使用 @font-face 自托管。
 */

export const metadata: Metadata = {
  title: profile.siteTitle,
  description: profile.siteDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // suppressHydrationWarning 防止 next-themes 切换主题时的 hydration 警告
      suppressHydrationWarning
      className="h-full"
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {/* ThemeProvider 提供全站明/暗主题 */}
        <ThemeProvider>
          <Header />
          {/* 主内容区域，max-w-4xl 限制最大宽度并居中 */}
          <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-12">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
