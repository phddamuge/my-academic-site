/**
 * News 数据文件
 * 按时间倒序排列（最新的放最上方）。
 * 填写说明：
 *   - date:    显示的日期字符串，如 "2026.06"
 *   - emoji:   可选的 emoji 图标，增加视觉辨识度
 *   - content: 动态内容，支持普通文本
 *   - link:    可选外链，点击跳转
 */

export interface NewsItem {
  date: string;
  emoji?: string;
  content: string;
  link?: string;
}

export const news: NewsItem[] = [
  {
    date: "2026.06",
    emoji: "🚀",
    content: "One paper accepted by CVPR 2026!",
    link: "#", // 替换为论文链接
  },
  {
    date: "2026.01",
    emoji: "🎓",
    content: "Started my internship at [Company Name] as a Research Intern.",
  },
  {
    date: "2025.09",
    emoji: "📄",
    content: "One paper accepted by NeurIPS 2025.",
    link: "#",
  },
  {
    date: "2025.06",
    emoji: "🏆",
    content: "Awarded [Scholarship/Award Name] by [Organization].",
  },
  {
    date: "2025.01",
    emoji: "🌏",
    content: "Attended [Conference Name] in [City, Country] and presented our work.",
  },
];
