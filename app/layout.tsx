import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glory Paulson — Frontend Developer",
  description:
    "Personal portfolio of Glory Paulson, a frontend developer with 2 years of experience in Angular, React, TypeScript, and Tailwind CSS.",
  keywords: ["Glory Paulson", "Frontend Developer", "React", "Angular", "TypeScript", "Portfolio"],
  authors: [{ name: "Glory Paulson" }],
  openGraph: {
    title: "Glory Paulson — Frontend Developer",
    description: "Crafting beautiful, performant web experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Fira+Code:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#080b1a] text-slate-200 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
