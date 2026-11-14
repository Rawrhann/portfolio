import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description: PROFILE.summary,
  keywords: [
    "Marc Rohann Ching",
    "Software Developer",
    "Computer Engineer",
    "Next.js",
    "Laravel",
    "React",
    "Python",
    "Cisco CCNA",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} | Portfolio`,
    description:
      "Computer Engineering student specializing in Full-Stack Software Development, Cybersecurity & Networking.",
    type: "website",
    url: PROFILE.siteUrl,
    images: [{ url: PROFILE.avatarPath, alt: PROFILE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: PROFILE.summary,
    images: [PROFILE.avatarPath],
  },
  icons: {
    icon: PROFILE.avatarPath,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
