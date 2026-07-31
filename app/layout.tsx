import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Selvakumaran Ramachandran - Senior Full Stack Engineer",
  description:
    "Senior Full Stack Engineer specializing in Java, Spring Boot, React, Microservices, and Azure cloud-native architecture. 6+ years building scalable, event-driven systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased font-sans`}>{children}</body>
    </html>
  );
}
