// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ScholarHunt - AI Scholarship Aggregator",
  description: "Find scholarships 10x faster with AI-powered matching and real-time aggregation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-xl md:text-2xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                SCHOLARHUNT
              </Link>
              
              <div className="flex gap-3 md:gap-6 text-sm md:text-base">
                <Link href="/search" className="font-semibold text-gray-700 hover:text-orange-600 transition">
                  Search
                </Link>
                <Link href="/saved" className="font-semibold text-gray-700 hover:text-orange-600 transition">
                  Saved
                </Link>
                <Link href="/calendar" className="font-semibold text-gray-700 hover:text-orange-600 transition">
                  Calendar
                </Link>
                <Link href="/profile" className="font-semibold text-gray-700 hover:text-purple-600 transition">
                  Profile
                </Link>
              </div>
            </div>
          </div>
        </nav>
        
        {children}
      </body>
    </html>
  );
}