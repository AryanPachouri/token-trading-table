import "./globals.css";
import { ReactNode } from "react";
import { Providers } from "@/lib/store";
import { Toaster } from "sonner";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "Token Discovery",
  description: "Live token discovery dashboard",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${jetbrains.variable} font-sans min-h-screen antialiased bg-bg text-text`}
      >
        <Providers>
          {/* ✅ NAVBAR WITH LOGO */}
          <nav className="w-full border-b border-border/40 bg-surface/60 backdrop-blur-md">
            <div className="mx-auto max-w-[1400px] flex items-center gap-3 px-6 py-4">
              <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition">
                <Image
                  src="/logo.svg"
                  alt="Site Logo"
                  width={36}
                  height={36}
                  priority
                />
                <span className="text-xl font-bold tracking-tight">
                  Token Discovery
                </span>
              </Link>
            </div>
          </nav>

          {/* MAIN CONTENT */}
          <main className="mx-auto max-w-[1400px] p-4 sm:p-6">
            {children}
          </main>
        </Providers>
        <Toaster richColors />
      </body>
    </html>
  );
}
