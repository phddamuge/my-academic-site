/**
 * Experience 数据文件（实习 / 工作经历）
 * 按时间倒序排列（最近的放最上方）。
 * 填写说明：
 *   - company:   公司/机构名称
 *   - logo:      公司 Logo 路径（放在 public/logos/ 目录下），留空显示首字母占位图
 *   - period:    时间段，如 "Jun. 2026 – Present"
 *   - role:      职位名称
 *   - location:  工作地点（可选）
 *   - bullets:   2~3 条核心成果 Bullet points
 */

export interface ExperienceItem {
  company: string;
  logo?: string;
  period: string;
  role: string;
  location?: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Company / Research Lab Name",
    logo: "", // 例如 "/logos/company.png"，留空则显示首字母
    period: "Jun. 2026 – Present",
    role: "Research Intern",
    location: "City, Country",
    bullets: [
      "Developed a novel [method] for [task], achieving XX% improvement over baselines on [benchmark].",
      "Collaborated with a team of N researchers to design and implement [system/framework].",
      "Paper submitted to [Conference/Journal] (under review).",
    ],
  },
  {
    company: "Another Company / University Lab",
    logo: "",
    period: "Sep. 2025 – May 2026",
    role: "Research Assistant",
    location: "City, Country",
    bullets: [
      "Investigated [research topic] and contributed to [outcome].",
      "Implemented and evaluated [algorithm/model] on [dataset], leading to [result].",
    ],
  },
  {
    company: "Undergraduate University / Lab",
    logo: "",
    period: "Sep. 2021 – Jun. 2025",
    role: "B.Eng. / B.S. in [Major]",
    location: "City, Country",
    bullets: [
      "GPA: X.XX / 4.0, Rank: Top X%",
      "Thesis: [Thesis Title] (Supervisor: Prof. [Name])",
      "Relevant coursework: [Course A], [Course B], [Course C].",
    ],
  },
];
