import "./globals.css";

export const metadata = {
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth [scrollbar-color:#6850ef_#050510] [scrollbar-width:thin] max-[680px]:[scroll-padding-top:30px] motion-reduce:scroll-auto motion-reduce:[&_*]:scroll-auto motion-reduce:[&_*]:duration-[.01ms]">
      <body className="m-0 bg-[#050510] font-sans text-[#f3f1ff] antialiased selection:bg-[#765bff] selection:text-white">
        {children}
      </body>
    </html>
  );
}