import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIUB TechFest 2026",
  description: "Explore events and register for AIUB TechFest 2026.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
