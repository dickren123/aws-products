import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AWS Products Guide - Complete AWS Services Overview",
  description: "Comprehensive guide to AWS products and services with features, use cases, and pricing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-orange-50 via-white to-gray-50">
        {children}
      </body>
    </html>
  );
}
