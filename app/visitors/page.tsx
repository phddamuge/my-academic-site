/**
 * Visitors 页面 — ClustrMaps 访客地图完整展示页。
 * 从 About Me 底部的迷你预览点击"查看详情"可跳转到此页。
 *
 * 使用方法：
 *   1. 访问 https://clustrmaps.com/add 注册账号
 *   2. 输入你的网站 URL（部署后的 GitHub Pages 地址）
 *   3. 将生成的 ID 替换下方所有 YOUR_CLUSTRMAPS_ID
 */

import { SectionTitle } from "@/components/SectionTitle";

export const metadata = {
  title: "Visitors",
};

export default function VisitorsPage() {
  return (
    <div>
      <SectionTitle
        title="Visitor Map"
        subtitle="Visitors from around the world — powered by ClustrMaps."
      />

      {/* ── ClustrMaps 大尺寸地图 ─────────────────────────── */}
      <div className="flex flex-col items-center gap-8">

        {/* 地图嵌入区域 */}
        <div className="w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--card)] p-4 flex justify-center">
          {/*
            替换 YOUR_CLUSTRMAPS_ID 为注册后获得的 ID
            w=a 表示自适应宽度（auto），也可指定如 w=600
          */}
          <script
            type="text/javascript"
            id="clustrmaps"
            src="//clustrmaps.com/map_v2.js?d=YOUR_CLUSTRMAPS_ID&cl=ffffff&w=a"
          />

          {/* 未配置时的占位提示 */}
          <div className="w-full py-20 flex flex-col items-center gap-4 text-center">
            <span className="text-5xl">🌍</span>
            <p className="text-base font-medium text-[var(--foreground)]">
              Visitor Map Coming Soon
            </p>
            <p className="text-sm text-[var(--muted)] max-w-sm leading-6">
              访问{" "}
              <a
                href="https://clustrmaps.com/add"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--foreground)] transition-colors"
              >
                clustrmaps.com
              </a>{" "}
              注册账号，将生成的 ID 替换代码中的{" "}
              <code className="font-mono text-xs bg-[var(--border)] px-1.5 py-0.5 rounded">
                YOUR_CLUSTRMAPS_ID
              </code>
            </p>
            <a
              href="https://clustrmaps.com/add"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-2 px-4 py-2 rounded-lg text-sm font-medium
                border border-[var(--border)]
                text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)]
                transition-colors
              "
            >
              Get my ClustrMaps ID →
            </a>
          </div>
        </div>

        {/* 说明文字 */}
        <p className="text-xs text-[var(--muted)] text-center max-w-md leading-5">
          地图会实时记录每位访客的地理位置，显示来自全球各地的访问热力分布。
          数据由 ClustrMaps 免费提供，无需服务器。
        </p>
      </div>
    </div>
  );
}
