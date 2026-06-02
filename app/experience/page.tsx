/**
 * Experience 页面 — 实习 / 工作 / 教育经历
 * 布局：左侧（公司 Logo + 时间） | 右侧（职位 + Bullet points）
 * 数据来源：data/experience.ts
 */

import Image from "next/image";
import { SectionTitle } from "@/components/SectionTitle";
import { experience } from "@/data/experience";
import { MapPin } from "lucide-react";

export const metadata = {
  title: "Experience",
};

export default function ExperiencePage() {
  return (
    <div>
      <SectionTitle
        title="Experience"
        subtitle="Internships, research positions, and education."
      />

      <ul className="space-y-10">
        {experience.map((item, i) => (
          <li
            key={i}
            className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-4 sm:gap-8"
          >
            {/* ── 左侧：Logo + 时间段 ────────────────────── */}
            <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2">
              {/* 公司 Logo 占位 */}
              <CompanyLogo
                logo={item.logo}
                company={item.company}
              />
              {/* 时间段 */}
              <span className="text-xs font-mono text-[var(--muted)] whitespace-nowrap">
                {item.period}
              </span>
            </div>

            {/* ── 右侧：内容 ────────────────────────────── */}
            <div>
              {/* 职位名 */}
              <h3 className="font-semibold text-[var(--foreground)] text-base leading-snug">
                {item.role}
              </h3>
              {/* 公司名 */}
              <p className="text-sm text-[var(--muted)] mt-0.5 mb-1">{item.company}</p>
              {/* 地点（可选） */}
              {item.location && (
                <p className="flex items-center gap-1 text-xs text-[var(--muted)] mb-3">
                  <MapPin size={11} />
                  {item.location}
                </p>
              )}
              {/* Bullet points */}
              <ul className="space-y-1.5">
                {item.bullets.map((bullet, j) => (
                  <li key={j} className="flex gap-2 text-sm text-[var(--muted)] leading-6">
                    <span className="mt-2.5 flex-shrink-0 w-1 h-1 rounded-full bg-[var(--muted)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── 公司 Logo 组件（有 logo 显示图片，无 logo 显示首字母占位） ──

function CompanyLogo({ logo, company }: { logo?: string; company: string }) {
  const initials = company
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="relative w-12 h-12 flex-shrink-0 rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--card)]">
      {logo ? (
        <Image
          src={logo}
          alt={`${company} logo`}
          fill
          className="object-contain p-1.5"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-sm font-bold text-[var(--muted)] select-none">
            {initials}
          </span>
        </div>
      )}
    </div>
  );
}
