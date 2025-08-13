import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tailor Measurement",
  description: "Offline tailor measurements app",
  manifest: "/manifest.webmanifest", // if you keep a static /public/manifest.webmanifest instead of app route,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <div className="flex flex-col">
          {/* Sidebar (left) */}
          <nav className="w-full border-b p-3 font-bold">Tailor App</nav>
          <div className="flex w-full">
            <div className="w-64 hidden md:block">
              <Sidebar />
            </div>


            {/* Mobile top nav (optional) */}

            {/* Main content */}
            <main className="flex-1 p-4 md:p-6 w-full">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
