import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SignalSage AI - AI-Powered BTC Trading Signals",
  description: "AI-driven buy/sell signals for Bitcoin, helping users make informed trading decisions and manage risk on Abstract L2.",
  keywords: ["Bitcoin", "BTC", "Trading Signals", "AI", "Abstract", "Blockchain"],
  openGraph: {
    title: "SignalSage AI",
    description: "AI-Powered BTC Signals for Optimal Trading",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
