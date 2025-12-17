import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Nastaliq_Urdu } from "next/font/google";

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
const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  variable: "--font-noto-nastaliq-urdu",
  subsets: ["arabic"],
  weight: ["400"], // Nastaliq usually has one weight
});
export const metadata: Metadata = {
  title: "Tailor Measurement",
  description: "Offline tailor measurements app",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoNastaliqUrdu.variable} antialiased min-h-screen`}
      >
        <div className="flex flex-col">
          <nav className="w-full border-b p-3 font-bold">Tailor App</nav>
          <div className="flex w-full">
            <div className="w-64 hidden md:block">
              <Sidebar />
            </div>
            <main className="flex-1 p-4 md:p-6 w-full">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
