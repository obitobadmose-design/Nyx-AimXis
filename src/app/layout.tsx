import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import { ToastProvider } from "./components/Toast";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AimXis Services | Premium Gaming Optimization & FPS Boosting",
  description:
    "Professional gaming optimization, FPS boosting, Windows tweaks, and performance services designed for competitive gamers. Unlock maximum performance with AimXis Services.",
  keywords: [
    "gaming optimization services",
    "performance optimization",
    "sensitivity tuning",
    "FPS optimization",
    "competitive gaming optimization",
    "low latency gaming",
    "input optimization",
    "gaming performance services",
  ],
  openGraph: {
    title: "AimXis Services | Unlock Maximum Performance",
    description:
      "Professional gaming optimization, FPS boosting, and performance services for competitive gamers.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AimXis Services | Unlock Maximum Performance",
    description:
      "Professional gaming optimization, FPS boosting, and performance services for competitive gamers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable}`}
    >
      <body className="antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
