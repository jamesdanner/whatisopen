import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "WhatIsOpen.today — Store Hours for Every U.S. Holiday",
    template: "%s | WhatIsOpen.today",
  },
  description:
    "Check which stores, restaurants, banks, and services are open or closed on U.S. holidays. One search replaces ten — Memorial Day, Thanksgiving, Christmas, and more.",
  metadataBase: new URL("https://whatisopen.today"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "WhatIsOpen.today",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} font-[family-name:var(--font-geist-sans)] antialiased bg-white text-slate-900`}
      >
        <Header />
        <main className="min-h-[calc(100vh-200px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
