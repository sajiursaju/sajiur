import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sajiur Rahman — Full-Stack Developer | AI Agent & AI Models",
  description: "Sajiur Rahman — Full-Stack Developer since 2016. I build Websites, Mobile Apps, AI Agents, Custom AI Models, Payment, Dashboard. From idea to live platform.",
  keywords: ["Sajiur Rahman", "Full-Stack Developer", "AI Agent", "AI Model", "React Native", "Next.js", "Portfolio"],
  authors: [{ name: "Sajiur Rahman" }],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Sajiur Rahman — Full-Stack Developer",
    description: "I turn your idea into a complete platform — Web, Mobile, AI Agent, AI Model.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}