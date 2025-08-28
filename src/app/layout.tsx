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
  title: "Interactive Folder Animation",
  description: "A 3D interactive folder component with smooth animations, CSS transforms, and beautiful background gradients. Experience the magic of folder interactions with hover effects and dynamic file animations.",
  keywords: ["folder", "animation", "3D", "CSS transforms", "interactive", "Next.js", "Tailwind CSS"],
  openGraph: {
    title: "Interactive Folder Animation",
    description: "A 3D interactive folder component with smooth animations and beautiful gradients",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
