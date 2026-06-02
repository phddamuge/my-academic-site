/**
 * About Me — 首页
 * 布局：左右两栏（大屏） / 上下堆叠（小屏）
 * 左侧：个人照片（正方形，rounded-xl）
 * 右侧：姓名、身份、简介段落、联系方式按钮
 */

import Image from "next/image";
import Link from "next/link";
import { Mail, BookOpen, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { news } from "@/data/news";

export default function AboutPage() {
  // 首页只展示最近 3 条 News
  const recentNews = news.slice(0, 3);

  return (
    <div className="space-y-16">

      {/* ═══ Hero：照片 + 简介 ════════════════════════════════ */}
      <section className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 items-start">

        {/* ── 左侧：照片 ─────────────────────────────────── */}
        <div className="flex justify-center md:justify-start">
          {/* 照片容器：首字母占位始终在底层，图片叠加在上 */}
          <div className="relative w-56 h-56 md:w-64 md:h-64 flex-shrink-0 rounded-xl bg-[var(--card)] overflow-hidden flex items-center justify-center">
            {/* 首字母占位（图片未提供或加载中时可见） */}
            <span className="text-5xl font-bold text-[var(--muted)] select-none absolute">
              {profile.name.charAt(0)}
            </span>
            {/* 个人照片：替换 public/photo.jpg 即可 */}
            <Image
              src={profile.photo}
              alt={`${profile.name} photo`}
              fill
              priority
              className="rounded-xl object-cover"
            />
          </div>
        </div>

        {/* ── 右侧：文字信息 ──────────────────────────────── */}
        <div className="space-y-4">
          {/* 姓名 */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
              {profile.name}
            </h1>
            {profile.nameZh && (
              <p className="text-lg text-[var(--muted)] mt-0.5">{profile.nameZh}</p>
            )}
          </div>

          {/* 身份 + 单位 */}
          <div className="space-y-0.5">
            <p className="text-base font-medium text-[var(--foreground)]">
              {profile.role}
            </p>
            <p className="text-sm text-[var(--muted)]">{profile.affiliation}</p>
          </div>

          {/* 个人简介段落 */}
          <div className="space-y-3 text-sm leading-7 text-[var(--muted)] max-w-prose">
            {profile.bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* 联系方式按钮组 */}
          <div className="flex flex-wrap gap-2 pt-2">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
              >
                <Mail size={13} />
                Email
              </a>
            )}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
              >
                <GithubIcon size={13} />
                GitHub
              </a>
            )}
            {profile.googleScholar && (
              <a
                href={profile.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
              >
                <BookOpen size={13} />
                Google Scholar
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
              >
                <ExternalLink size={13} />
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ═══ 最新动态（首页预览） ════════════════════════════ */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">
            Recent News
          </h2>
          <Link
            href="/news"
            className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            View all →
          </Link>
        </div>

        <ul className="space-y-3">
          {recentNews.map((item, i) => (
            <li key={i} className="flex gap-4 text-sm">
              {/* 日期 */}
              <span className="flex-shrink-0 w-20 text-[var(--muted)] font-mono text-xs pt-0.5">
                {item.date}
              </span>
              {/* 内容 */}
              <span className="text-[var(--foreground)] leading-6">
                {item.emoji && <span className="mr-1">{item.emoji}</span>}
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-2"
                  >
                    {item.content}
                  </a>
                ) : (
                  item.content
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ═══ ClustrMaps 访客地图 ═══════════════════════════════
          注册地址：https://clustrmaps.com
          注册后将下方 data-id 替换为你的专属 ID
          ═════════════════════════════════════════════════════ */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--foreground)] mb-6">
          Visitor Map
        </h2>
        <div className="flex flex-col items-center gap-4">
          {/*
            使用方法：
            1. 访问 https://clustrmaps.com/add 注册账号
            2. 填入你的网站 URL（部署后的 GitHub Pages 地址）
            3. 将生成的 ID 替换下方 "YOUR_CLUSTRMAPS_ID"（两处）
            4. 地图会自动开始记录访客地理位置
          */}
          <script
            type="text/javascript"
            id="clustrmaps"
            src="//clustrmaps.com/map_v2.js?d=YOUR_CLUSTRMAPS_ID&cl=ffffff&w=400"
          />

          {/* 占位框（替换 ID 后此区块会被地图脚本覆盖） */}
          <div className="w-full max-w-md py-10 rounded-xl border border-dashed border-[var(--border)] flex flex-col items-center gap-3 text-center">
            <span className="text-3xl">🌍</span>
            <p className="text-sm font-medium text-[var(--foreground)]">Visitor Map</p>
            <p className="text-xs text-[var(--muted)] max-w-xs leading-5">
              前往{" "}
              <a
                href="https://clustrmaps.com/add"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--foreground)]"
              >
                clustrmaps.com
              </a>{" "}
              注册并获取你的 ID，替换代码中的{" "}
              <code className="font-mono bg-[var(--card)] px-1 rounded text-xs">YOUR_CLUSTRMAPS_ID</code>
              {" "}即可显示实时访客地图。
            </p>
          </div>

          {/* 查看完整地图链接 */}
          <Link
            href="/visitors"
            className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            View full visitor map →
          </Link>
        </div>
      </section>

    </div>
  );
}
