import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/lib/theme-context";
import { StructuredData } from "@/components/seo/structured-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "La Maison | Fine Dining Restaurant",
  description:
    "Experience the finest French and Mediterranean cuisine at La Maison. Reserve your table for an unforgettable dining experience crafted with passion since 1998.",
  keywords: [
    "fine dining",
    "French restaurant",
    "Mediterranean cuisine",
    "reservation",
    "La Maison",
    "premium restaurant",
  ],
  openGraph: {
    title: "La Maison | Fine Dining Restaurant",
    description:
      "Experience the finest French and Mediterranean cuisine. Reserve your table for an unforgettable dining experience.",
    type: "website",
    locale: "en_US",
    siteName: "La Maison",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Maison | Fine Dining Restaurant",
    description:
      "Experience the finest French and Mediterranean cuisine. Reserve your table today.",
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
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased bg-white dark:bg-gray-900`}>
        <StructuredData />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
