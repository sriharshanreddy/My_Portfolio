import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Sri Harshan Reddy | Full Stack Developer",
  description:
    "Full Stack Developer portfolio showcasing skills in React, Next.js, Node.js, and more.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Sri Harshan Reddy" }],
  openGraph: {
    title: "Sri Harshan Reddy | Full Stack Developer",
    description:
      "Full Stack Developer portfolio showcasing skills in React, Next.js, Node.js, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} font-sans`}>{children}</body>
    </html>
  );
}
