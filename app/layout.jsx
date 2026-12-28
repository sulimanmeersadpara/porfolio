import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata = {
  title: "Muhammad Suliman Meer | Full Stack Developer",
  description:
    "Portfolio of Muhammad Suliman Meer, a Full Stack Developer in Lahore working with Python, Django, FastAPI, Next.js and React, from database design and REST APIs to hosting and DNS.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={hanken.variable}>
      <body className="m-0 overflow-x-clip bg-void font-sans text-ink antialiased selection:bg-indigo selection:text-white">
        {children}
      </body>
    </html>
  );
}
