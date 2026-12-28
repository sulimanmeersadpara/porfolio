import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Muhammad Suliman Meer — Full Stack Developer & Cloud Deployment Engineer",
  description:
    "Interactive 3D developer portfolio of Muhammad Suliman Meer — Full Stack Developer specializing in Python, Django, FastAPI, Next.js, React, codebase engineering, and Hostinger/Cloudflare/SiteGround deployments.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} [scrollbar-color:#6850ef_#050510] [scrollbar-width:thin]`}
    >
      <body className="m-0 overflow-x-hidden bg-[#050510] font-sans text-[#f3f1ff] antialiased selection:bg-[#765bff] selection:text-white">
        {children}
      </body>
    </html>
  );
}
