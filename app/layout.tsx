import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NavBar from '@/app/client/NavBar'
import "./globals.css";

import PaintBucket from "./sharedComponents/BucketIcon";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paint Shelter",
  description: "Find a home for that paint you're not sure what to do with",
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
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="min-h-full flex flex-col">
        <h1>in the layout page</h1>
        <NavBar />
        <div className="min-h-screen bg-gray-100 flex flex-col  py-6 px-6 lg:px-8  min-w-fit">
          {children}
        </div>
      </body>
    </html>
  );
}
