"use client";

/**
 * ThemeToggle — 明/暗模式切换按钮（Sun / Moon 图标）。
 * 使用 useTheme hook 读取和设置当前主题。
 * mounted 检查防止 SSR Hydration 不匹配。
 */

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // 避免服务端渲染时图标与客户端不匹配
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // 占位，保持布局不抖动
    return <span className="w-9 h-9 inline-block" />;
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "切换到亮色模式" : "切换到暗色模式"}
      className="
        p-2 rounded-lg
        text-[var(--muted)] hover:text-[var(--foreground)]
        hover:bg-[var(--card)]
        transition-colors duration-200
        cursor-pointer
      "
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
