import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HiveNote",
  description: "Peer-to-peer academic resource sharing platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950`}>
        <Providers>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <footer className="py-8 text-center text-sm text-slate-500 border-t border-slate-200 dark:border-slate-800 mt-auto bg-white dark:bg-slate-900">
            <div className="container mx-auto">
              <p className="font-semibold text-blue-900 dark:text-blue-400 mb-2">HiveNote</p>
              <p>© {new Date().getFullYear()} HiveNote. All rights reserved.</p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
