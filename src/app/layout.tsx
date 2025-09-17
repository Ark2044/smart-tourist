import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClientLayout } from "@/components/layout/ClientLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Smart Tourist Platform",
    template: "%s | Smart Tourist Platform"
  },
  description: "Advanced digital identity verification, real-time safety monitoring, and AI-powered assistance for smart tourism. Secure, multilingual, and blockchain-powered tourist safety platform.",
  keywords: ["smart tourism", "digital identity", "tourist safety", "blockchain", "KYC", "emergency assistance", "multilingual support"],
  authors: [{ name: "Smart Tourist Team" }],
  creator: "Smart Tourist Platform",
  publisher: "Smart Tourist Platform",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://smart-tourist.com",
    title: "Smart Tourist Platform",
    description: "Advanced digital identity verification and safety monitoring for smart tourism",
    siteName: "Smart Tourist Platform",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Tourist Platform",
    description: "Advanced digital identity verification and safety monitoring for smart tourism",
    creator: "@smarttourist",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="theme-color" content="#2563eb" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased page-container`}
      >
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
