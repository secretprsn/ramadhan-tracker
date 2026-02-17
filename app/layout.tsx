import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ramadhan Tracker",
  description: "Ramadhan Tracker Keluarga",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-gradient-to-br from-black via-emerald-800 to-black text-white min-h-screen`}
      >
        <div className="flex min-h-screen">

          {/* Sidebar */}
          <aside className="hidden md:flex flex-col w-64 bg-black/40 backdrop-blur-md border-r border-emerald-700 p-6">
            <h1 className="text-2xl font-bold mb-8">
              Ramadhan Tracker
            </h1>
            <nav className="flex flex-col gap-4">
              <a href="/" className="hover:text-emerald-400">
                Dashboard
              </a>
              <a href="/jadwal" className="hover:text-emerald-400">
                Jadwal
              </a>
              <a href="/tracker" className="hover:text-emerald-400">
                Tracker
              </a>
            </nav>
          </aside>

          {/* Content */}
          <main className="flex-1 p-4 md:p-8">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}
