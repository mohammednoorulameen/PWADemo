import type { Metadata, Viewport } from "next";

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
  title: "Swakriti",
  description:
    "Swakriti is a platform for creating and sharing virtual try-on experiences.",

  //  PWA Manifest
  manifest: "/manifest.webmanifest",

  //  PWA Icons
  icons: {
    icon: "https://ik.imagekit.io/swakriti2024/Logo/Secondary%20Logo.png?updatedAt=1755147289903",
    shortcut:
      "https://ik.imagekit.io/swakriti2024/Logo/Secondary%20Logo.png?updatedAt=1755147289903",
    apple:
      "https://ik.imagekit.io/swakriti2024/Logo/Secondary%20Logo.png?updatedAt=1755147289903",
  },
};

//  PWA Theme Color
export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}