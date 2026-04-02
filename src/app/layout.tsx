import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "One Font Size Formula for Every Screen Format — CSS cqmin",
  description:
    "A single CSS formula for responsive typography that scales across any format — from 468×60 banners to 1080×1920 stories to Ultra HD 8K narrowcasting screens. Uses cqmin, no JavaScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-(family-name:--font-inter)">{children}</body>
    </html>
  );
}
