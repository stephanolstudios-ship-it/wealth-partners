import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FloatingNotifications from "@/components/FloatingNotifications";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Wealth Partners Inc. | Premium Investment Platform",
  description: "Sophisticated wealth management and investment platform prototype. All activity is simulated for demonstration purposes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-black antialiased`}>
        {children}
        <FloatingNotifications />
      </body>
    </html>
  );
}
