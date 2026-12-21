/**
 * Structured Knowledge Base & quick prompts for Section 07 ("Ask Ashutosh AI").
 */
export const AI_KNOWLEDGE = {
  welcomeMessage:
    "Hey! I'm Rana's portfolio assistant. Ask me about his Java & MERN stack, Zerodha Clone / WanderLust / Finova builds, 500+ DSA stats, or why he fits your SWE team.",
  quickPrompts: [
    "Summarize Rana's tech stack",
    'Tell me about the Zerodha Clone',
    'What are his DSA stats?',
    'Why hire Rana for an SWE role?'
  ],
  entries: [
    {
      keywords: ['stack', 'tech', 'skill', 'language', 'mern', 'java', 'tool'],
      reply:
        'Rana uses Java (Primary), C++, JavaScript (ES6+), HTML5, and CSS3. His full-stack web stack includes React.js, Vite, Node.js, Express.js, Tailwind CSS, and MongoDB, backed by core CS fundamentals (DSA, OOP, DBMS, Operating Systems, REST API Design) and Git, GitHub, Postman, VS Code, and Vercel.'
    },
    {
      keywords: ['zerodha', 'trading', 'stock', 'project', 'finova', 'wanderlust'],
      reply:
        'His three production MERN builds are: 1) Zerodha Clone (React Vite + Node/Express/MongoDB brokerage dashboard with watchlists, holdings, positions, simulated buy/sell orders & auth), 2) WanderLust (MERN travel stay & review platform live at WanderLust.vercel.app), and 3) Finova (MERN finance management app live at cloud-income.vercel.app).'
    },
    {
      keywords: ['dsa', 'contest', 'leetcode', 'codechef', 'codevita', 'problem'],
      reply:
        'Rana has solved 500+ Data Structures & Algorithms problems in Java and C++ across LeetCode (ranaashutosh_singhrajput) and competitive platforms, participated in 25+ rated programming contests (CodeChef: solar_boat_36), and is actively preparing for TCS CodeVita 2026.'
    },
    {
      keywords: ['hire', 'swe', 'why', 'intern', 'role', 'resume', 'education', 'cgpa'],
      reply:
        'Rana combines 500+ DSA problem discipline with 3 deployed full-stack MERN applications, industry experience from his Java Programming Internship at Ramraj Technology Solutions (Aug 2025), and an IIT Kharagpur NPTEL Blockchain certification (73%, Jan–Apr 2026) while maintaining a 7.3 CGPA in B.Tech CSE (5th Sem, TIT-E Bhopal).'
    }
  ],
  fallbackReply:
    'Rana Ashutosh Singh is a B.Tech CSE undergraduate (5th Sem, TIT-E Bhopal, RGPV, 7.3 CGPA) focused on Java, DSA (500+ solved), and Full-Stack MERN (Zerodha Clone, WanderLust, Finova). Try asking about his stack, Zerodha Clone, or DSA stats!'
};
