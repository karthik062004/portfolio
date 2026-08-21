import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import CommandPalette from "@/components/ui/CommandPalette";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Karthik K K | Full Stack Developer & Cybersecurity Enthusiast",
  description: "Personal portfolio website of Karthik K K, MCA student, Full Stack Developer, Cybersecurity Enthusiast, and Machine Learning Explorer.",
  metadataBase: new URL("https://karthik-shanks-portfolio.vercel.app"),
  keywords: [
    "Karthik K K",
    "Karthik",
    "Full Stack Developer",
    "Cybersecurity",
    "Ethical Hacker",
    "VAPT",
    "OSINT",
    "Machine Learning",
    "Python Developer",
    "MCA Student India",
  ],
  authors: [{ name: "Karthik K K" }],
  openGraph: {
    title: "Karthik K K | Portfolio Showcase",
    description: "Discover full-stack web architectures, penetration testing utilities, and intelligence dashboards crafted by Karthik K K.",
    url: "https://karthik-shanks-portfolio.vercel.app",
    siteName: "Karthik K K Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Karthik K K Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthik K K | Full Stack & Cyber Security",
    description: "Discover full-stack web architectures, penetration testing utilities, and intelligence dashboards crafted by Karthik K K.",
    images: ["/og-image.png"],
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-[#f5f5f7]">
        {/* Scroll Progress Glow Bar */}
        <ScrollProgress />
        
        {/* Custom Glowing Cursor (Hides default cursor on Desktop) */}
        <CustomCursor />
        
        {/* Cmd+K Command Search Palette */}
        <CommandPalette />
        
        {/* Global Navigation Header */}
        <Header />
        
        {/* Page Content */}
        <main className="flex-1">{children}</main>
        
        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
