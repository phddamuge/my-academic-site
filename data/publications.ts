/**
 * Publications 数据文件
 * 按年份倒序排列（最新的放最上方）。
 * 填写说明：
 *   - year:     发表年份，用于分组显示
 *   - title:    论文标题
 *   - authors:  作者列表，【你的名字】用 "bold:" 前缀标记，会自动加粗
 *   - venue:    发表会议/期刊（斜体显示）
 *   - tldr:     可选的一句话总结
 *   - links:    各类链接（paper/arxiv/code/project/bibtex 均可选）
 *   - image:    可选的 teaser 图路径（放在 public/ 目录下）
 */

export interface PublicationLink {
  paper?: string;
  arxiv?: string;
  code?: string;
  project?: string;
  bibtex?: string; // BibTeX 原文，用于复制弹窗
}

export interface Publication {
  year: number;
  title: string;
  authors: string[]; // 以 "bold:" 开头表示需要加粗
  venue: string;
  tldr?: string;
  links: PublicationLink;
  image?: string;
}

export const publications: Publication[] = [
  // ── 2026 ─────────────────────────────────────────────────
  {
    year: 2026,
    title:
      "Your Awesome Paper Title: A Novel Approach to [Problem]",
    authors: [
      "bold:Your Name", // ← 你的名字，会自动加粗
      "Co-Author A",
      "Co-Author B",
      "Advisor Name",
    ],
    venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2026",
    tldr: "We propose a new method that achieves state-of-the-art results on [benchmark].",
    links: {
      paper: "#",
      arxiv: "#",
      code: "https://github.com/yourusername/repo",
      bibtex: `@inproceedings{yourname2026awesome,
  title={Your Awesome Paper Title},
  author={Your Name and Co-Author A and Co-Author B and Advisor Name},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition},
  year={2026}
}`,
    },
  },
  // ── 2025 ─────────────────────────────────────────────────
  {
    year: 2025,
    title: "Another Great Paper on [Topic]",
    authors: [
      "Co-Author A",
      "bold:Your Name",
      "Co-Author C",
    ],
    venue: "Neural Information Processing Systems (NeurIPS), 2025",
    tldr: "We introduce a new framework for [task] using [method].",
    links: {
      arxiv: "#",
      code: "#",
      bibtex: `@inproceedings{coauthora2025another,
  title={Another Great Paper on Topic},
  author={Co-Author A and Your Name and Co-Author C},
  booktitle={Advances in Neural Information Processing Systems},
  year={2025}
}`,
    },
  },
];
