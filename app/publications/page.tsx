"use client";

/**
 * Publications 页面
 * - 按年份倒序分组展示论文
 * - 作者中以 "bold:" 开头的名字加粗显示（表示用户自己）
 * - BibTeX 点击展开 inline 代码块
 * - 链接按钮：[Paper] [arXiv] [Code] [Project] [BibTeX]
 */

import { useState } from "react";
import { SectionTitle } from "@/components/SectionTitle";
import { publications, type Publication } from "@/data/publications";
import { Copy, Check } from "lucide-react";

export default function PublicationsPage() {
  // 按年份分组
  const grouped = publications.reduce<Record<number, Publication[]>>((acc, pub) => {
    (acc[pub.year] ??= []).push(pub);
    return acc;
  }, {});

  // 年份列表倒序
  const years = Object.keys(grouped)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div>
      <SectionTitle
        title="Publications"
        subtitle="* indicates equal contribution."
      />

      <div className="space-y-12">
        {years.map((year) => (
          <section key={year}>
            {/* 年份标题 */}
            <h2 className="text-sm font-semibold text-[var(--muted)] uppercase tracking-widest mb-6">
              {year}
            </h2>

            <ul className="space-y-8">
              {grouped[year].map((pub, i) => (
                <PaperCard key={i} pub={pub} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

// ── 单篇论文卡片 ───────────────────────────────────────────────

function PaperCard({ pub }: { pub: Publication }) {
  const [bibtexOpen, setBibtexOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    if (!pub.links.bibtex) return;
    navigator.clipboard.writeText(pub.links.bibtex).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <li className="group border-l-2 border-[var(--border)] pl-5 hover:border-[var(--foreground)] transition-colors">
      {/* 论文标题 */}
      <h3 className="font-semibold text-[var(--foreground)] text-base leading-snug mb-1.5">
        {pub.title}
      </h3>

      {/* 作者列表 */}
      <p className="text-sm text-[var(--muted)] mb-1">
        {pub.authors.map((author, i) => {
          const isBold = author.startsWith("bold:");
          const name = isBold ? author.slice(5) : author;
          return (
            <span key={i}>
              {isBold ? (
                <strong className="text-[var(--foreground)] font-semibold">{name}</strong>
              ) : (
                name
              )}
              {i < pub.authors.length - 1 && (
                <span className="mx-0.5">, </span>
              )}
            </span>
          );
        })}
      </p>

      {/* 会议/期刊（斜体） */}
      <p className="text-sm italic text-[var(--muted)] mb-1">{pub.venue}</p>

      {/* TL;DR */}
      {pub.tldr && (
        <p className="text-xs text-[var(--muted)] mb-2 leading-5">
          <span className="font-medium not-italic">TL;DR:</span> {pub.tldr}
        </p>
      )}

      {/* 链接按钮组 */}
      <div className="flex flex-wrap gap-2 mt-3">
        {pub.links.paper && (
          <LinkBadge href={pub.links.paper} label="Paper" />
        )}
        {pub.links.arxiv && (
          <LinkBadge href={pub.links.arxiv} label="arXiv" />
        )}
        {pub.links.code && (
          <LinkBadge href={pub.links.code} label="Code" />
        )}
        {pub.links.project && (
          <LinkBadge href={pub.links.project} label="Project" />
        )}
        {pub.links.bibtex && (
          <button
            onClick={() => setBibtexOpen((v) => !v)}
            className="
              px-2.5 py-1 rounded-md text-xs font-medium
              border border-[var(--border)]
              text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)]
              transition-colors cursor-pointer
            "
          >
            BibTeX
          </button>
        )}
      </div>

      {/* BibTeX 展开区域 */}
      {bibtexOpen && pub.links.bibtex && (
        <div className="mt-3 relative">
          <pre className="text-xs leading-5 p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] overflow-x-auto text-[var(--muted)] whitespace-pre-wrap">
            {pub.links.bibtex}
          </pre>
          <button
            onClick={handleCopy}
            aria-label="Copy BibTeX"
            className="
              absolute top-2 right-2 p-1.5 rounded-md
              text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border)]
              transition-colors cursor-pointer
            "
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>
      )}
    </li>
  );
}

// ── 链接徽章按钮 ───────────────────────────────────────────────
function LinkBadge({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        px-2.5 py-1 rounded-md text-xs font-medium
        border border-[var(--border)]
        text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)]
        transition-colors
      "
    >
      {label}
    </a>
  );
}
