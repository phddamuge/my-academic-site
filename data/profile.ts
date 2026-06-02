/**
 * 个人信息配置文件
 * 修改这里即可更新网站中所有引用到个人信息的地方。
 */

export const profile = {
  // ── 基本信息 ─────────────────────────────────────────────
  name: "Your Name",           // 显示在 Header 和 About Me 的名字
  nameZh: "你的中文名",          // 可选，中文名（About Me 副标题）
  role: "Ph.D. Student / Research Intern", // 当前身份
  affiliation: "University Name / Lab Name",
  photo: "/photo.jpg",         // 放在 public/ 目录下

  // ── 社交链接 ─────────────────────────────────────────────
  github: "https://github.com/yourusername",
  googleScholar: "https://scholar.google.com/citations?user=YOURID",
  email: "your.email@university.edu",
  twitter: "",                 // 可留空
  linkedin: "",                // 可留空

  // ── About Me 正文简介 ─────────────────────────────────────
  bio: [
    "I am a [role] at [affiliation], advised by [Prof. Name]. My research interests lie in [area 1] and [area 2], with a focus on [specific topic].",
    "Before joining [current institution], I received my B.Eng./B.S. in [major] from [undergraduate university] in [year].",
    "I am currently looking for [PhD/internship] positions in [field]. Feel free to reach out!",
  ],

  // ── 网站元信息 ────────────────────────────────────────────
  siteTitle: "Your Name — Academic Homepage",
  siteDescription: "Personal academic website of Your Name, researcher in [field].",
};
