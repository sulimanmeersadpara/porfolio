import { FaCode, FaDatabase, FaGlobe, FaLock, FaPuzzlePiece, FaServer, FaUsers, FaWallet } from "react-icons/fa";
import {
  SiCloudflare,
  SiCplusplus,
  SiCursor,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGoogle,
  SiHostinger,
  SiJavascript,
  SiJsonwebtokens,
  SiNextdotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

// Brand colours, lightened where the original is too dark for this background
const icons = {
  Python: [SiPython, "#ffd43b"],
  Django: [SiDjango, "#44b78b"],
  "Django REST Framework": [SiDjango, "#ff6b6b"],
  FastAPI: [SiFastapi, "#10c5ae"],
  "Next.js": [SiNextdotjs, "#ffffff"],
  "React.js": [SiReact, "#61dafb"],
  TypeScript: [SiTypescript, "#4d9bea"],
  JavaScript: [SiJavascript, "#f7df1e"],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8"],
  Hostinger: [SiHostinger, "#a08bff"],
  Cloudflare: [SiCloudflare, "#f6821f"],
  SiteGround: [FaServer, "#8db8ff"],
  Vercel: [SiVercel, "#ffffff"],
  Docker: [SiDocker, "#3ea6ff"],
  "DNS & Nameservers": [FaGlobe, "#28dafa"],
  "SSL / TLS & Domains": [FaLock, "#36e2a1"],
  PostgreSQL: [SiPostgresql, "#7fa8e8"],
  MySQL: [FaDatabase, "#5fb0d9"],
  SQLite: [SiSqlite, "#6cc1ef"],
  JWT: [SiJsonwebtokens, "#ffffff"],
  "Google OAuth": [SiGoogle, "#6ea8fe"],
  JazzCash: [FaWallet, "#ffc107"],
  "C++": [SiCplusplus, "#6aa9e0"],
  Git: [SiGit, "#f4664a"],
  GitHub: [SiGithub, "#ffffff"],
  Postman: [SiPostman, "#ff7f50"],
  "GitHub Copilot": [SiGithubcopilot, "#ffffff"],
  "Cursor AI": [SiCursor, "#ffffff"],
  "Problem Solving": [FaPuzzlePiece, "#36e2a1"],
  "Team Collaboration": [FaUsers, "#28dafa"],
};

export default function SkillIcon({ name }) {
  const [Icon, color] = icons[name] ?? [FaCode, "#8db8ff"];
  return <Icon aria-hidden="true" className="shrink-0 text-lg" style={{ color }} />;
}
