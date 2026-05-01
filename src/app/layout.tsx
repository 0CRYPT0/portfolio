import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? `https://${process.env.NEXT_PUBLIC_SITE_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Oussema — Full-Stack Developer",
  description: "Full-stack developer from Tunisia. Building web apps, ERPs, and automation tools.",
  openGraph: {
    type: "website",
    title: "Oussema — Full-Stack Developer",
    description: "Full-stack developer from Tunisia. Building web apps, ERPs, and automation tools.",
    siteName: "Oussema's Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oussema — Full-Stack Developer",
    description: "Full-stack developer from Tunisia. Building web apps, ERPs, and automation tools.",
    creator: "@O_SamaX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col items-center px-3 sm:px-5 pt-5 sm:pt-7 pb-8 sm:pb-10" style={{ background: "var(--background)" }}>
            <div className="w-full max-w-[560px] flex flex-col gap-[10px]">
              {children}
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
