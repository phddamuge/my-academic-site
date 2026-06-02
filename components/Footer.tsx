/**
 * Footer — 全站底部（多页面复用）。
 * 显示版权信息和快速链接。
 */

import Link from "next/link";
import { profile } from "@/data/profile";

const footerLinks = [
  { label: "About",        href: "/" },
  { label: "News",         href: "/news" },
  { label: "Publications", href: "/publications" },
  { label: "Experience",   href: "/experience" },
  { label: "Visitors",     href: "/visitors" },
];

export function Footer() {
  const year = 2026; // 更新年份

  return (
    <footer className="border-t border-[var(--border)] mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row justify-between gap-6">

          {/* 左侧：名字 + 版权 */}
          <div>
            <p className="font-semibold text-[var(--foreground)]">{profile.name}</p>
            <p className="text-xs text-[var(--muted)] mt-1">
              © {year} {profile.name}. Built with Next.js & Tailwind CSS.
            </p>
          </div>

          {/* 右侧：导航链接 */}
          <nav className="flex flex-wrap gap-x-4 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
