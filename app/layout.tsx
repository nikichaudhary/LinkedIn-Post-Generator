import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LinkedIn Post Generator",
  description: "Generate scroll-stopping LinkedIn posts with AI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.className}>
      <body className="min-h-screen bg-gray-50">
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-semibold text-gray-900 text-sm">
              PostGenius
            </Link>
            <Link
              href="/queue"
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              Scheduled Queue
            </Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
