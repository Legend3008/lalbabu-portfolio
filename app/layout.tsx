import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lalbabuyadav.com"),
  title: {
    default: "Lalbabu Yadav — Software Engineer & Technology Entrepreneur",
    template: "%s | Lalbabu Yadav",
  },
  description:
    "Software Engineer, Full Stack Developer, AI Developer, and Technology Entrepreneur building technology that solves meaningful problems at scale. Specializing in React, Next.js, Python, AI/ML, and distributed systems.",
  keywords: [
    "Lalbabu Yadav",
    "Software Engineer",
    "Full Stack Developer",
    "AI Developer",
    "Technology Entrepreneur",
    "React Developer",
    "Next.js",
    "Python",
    "Machine Learning",
    "System Design",
    "Portfolio",
  ],
  authors: [{ name: "Lalbabu Yadav" }],
  creator: "Lalbabu Yadav",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lalbabuyadav.com",
    title: "Lalbabu Yadav — Software Engineer & Technology Entrepreneur",
    description:
      "Building technology that solves meaningful problems at scale. Software Engineer | AI Developer | Entrepreneur",
    siteName: "Lalbabu Yadav Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lalbabu Yadav — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lalbabu Yadav — Software Engineer & Technology Entrepreneur",
    description:
      "Building technology that solves meaningful problems at scale.",
    creator: "@lalbabuyadav",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body
        className={`${inter.variable} ${geistSans.variable} font-sans antialiased bg-black text-white`}
      >
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
