/**
 * News 页面 — 时间轴格式展示所有动态。
 * 数据来源：data/news.ts
 * 布局：左侧时间戳（等宽）+ 竖线 + 右侧内容
 */

import { SectionTitle } from "@/components/SectionTitle";
import { news } from "@/data/news";

export const metadata = {
  title: "News",
};

export default function NewsPage() {
  return (
    <div>
      <SectionTitle
        title="News"
        subtitle="Recent updates, papers, and announcements."
      />

      {/* ── 时间轴 ─────────────────────────────────────────── */}
      <ol className="relative space-y-0">
        {news.map((item, i) => (
          <li key={i} className="flex gap-6 group">
            {/* 左侧：日期 + 竖线 */}
            <div className="flex flex-col items-center flex-shrink-0 w-24">
              <span className="text-xs font-mono text-[var(--muted)] pt-1 whitespace-nowrap">
                {item.date}
              </span>
              {/* 竖线（最后一项不显示底部线段） */}
              {i < news.length - 1 && (
                <div className="w-px flex-1 bg-[var(--border)] mt-2 min-h-6" />
              )}
            </div>

            {/* 中间：圆点 */}
            <div className="flex flex-col items-center flex-shrink-0 mt-1.5">
              <div className="w-2 h-2 rounded-full bg-[var(--muted)] group-hover:bg-[var(--foreground)] transition-colors" />
            </div>

            {/* 右侧：内容 */}
            <div className="pb-8 flex-1">
              <p className="text-sm leading-7 text-[var(--foreground)]">
                {item.emoji && (
                  <span className="mr-2">{item.emoji}</span>
                )}
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-2 decoration-[var(--border)]"
                  >
                    {item.content}
                  </a>
                ) : (
                  item.content
                )}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
