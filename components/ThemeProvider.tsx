"use client";

/**
 * ThemeProvider — 包装 next-themes 提供全站明/暗主题切换。
 * attribute="class" 对应 globals.css 中的 .dark 选择器。
 * defaultTheme="system" 跟随系统偏好，可改为 "light" 强制默认亮色。
 */

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
