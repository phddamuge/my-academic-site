"use client";

/**
 * Header — 全站顶部导航栏。
 * 布局：左侧名字 (链接到首页) | 右侧导航链接 + 图标 + 主题切换
 * 移动端：导航链接折叠为汉堡菜单。
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, BookOpen, Menu, X } from "lucide-react";
import { GithubIcon } from "./icons";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/data/profile";

// ── 导航项 ──────────────────────────────────────────────────
const navLinks = [
  { label: "About",        href: "/" },
  { label: "News",         href: "/news" },
  { label: "Publications", href: "/publications" },
  { label: "Experience",   href: "/experience" },
  { label: "Visitors",     href: "/visitors" },
];

// ── 图标链接 ────────────────────────────────────────────────
function IconLinks() {
  return (
    <div className="flex items-center gap-1">
      {/* GitHub */}
      {profile.github && (
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
        >
          <GithubIcon size={18} />
        </a>
      )}
      {/* Google Scholar */}
      {profile.googleScholar && (
        <a
          href={profile.googleScholar}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Google Scholar"
          className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
        >
          <BookOpen size={18} />
        </a>
      )}
      {/* Email */}
      {profile.email && (
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
        >
          <Mail size={18} />
        </a>
      )}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="
      sticky top-0 z-50
      bg-[var(--background)]/90 backdrop-blur-md
      border-b border-[var(--border)]
    ">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">

        {/* ── 左侧：名字 ─────────────────────────────────── */}
        <Link
          href="/"
          className="font-semibold text-base text-[var(--foreground)] hover:opacity-70 transition-opacity"
        >
          {profile.name}
        </Link>

        {/* ── 右侧（桌面端）：导航 + 图标 + 主题切换 ──────── */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                  ${
                    isActive
                      ? "text-[var(--foreground)] bg-[var(--card)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)]"
                  }
                `}
              >
                {link.label}
              </Link>
            );
          })}

          {/* 分隔线 */}
          <span className="w-px h-5 bg-[var(--border)] mx-1" />

          <IconLinks />
          <ThemeToggle />
        </nav>

        {/* ── 右侧（移动端）：图标 + 汉堡菜单 ─────────────── */}
        <div className="flex items-center gap-1 md:hidden">
          <IconLinks />
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* ── 移动端下拉菜单 ────────────────────────────────── */}
      {menuOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)] px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${
                    isActive
                      ? "text-[var(--foreground)] bg-[var(--card)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)]"
                  }
                `}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
