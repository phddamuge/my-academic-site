/**
 * SectionTitle — 复用的页面/章节标题组件。
 * 用法：<SectionTitle title="Publications" />
 * 可选 subtitle 副标题，用于补充说明。
 */

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-10">
      <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-[var(--muted)] text-sm">{subtitle}</p>
      )}
      {/* 细线分割 */}
      <div className="mt-4 h-px bg-[var(--border)]" />
    </div>
  );
}
