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
  title: "Stacknova - AI-Powered Solutions",
  description: "Transform your business with cutting-edge AI and machine learning solutions",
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
      <body className="min-h-full flex flex-col bg-black text-white">
        {/* HEADER */}
        <header className="fixed top-0 w-full bg-black bg-opacity-95 border-b border-gray-800 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Stacknova
            </div>
            <nav className="hidden md:flex gap-8">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Services</a>
              <a href="#projects" className="text-gray-300 hover:text-white transition-colors">Projects</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
            </nav>
            <a
              href="#contact"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-full font-semibold transition-colors hidden sm:block"
            >
              Get Started
            </a>
          </div>
        </header>
        
        {/* Add padding to account for fixed header */}
        <div className="pt-16">
          {children}
        </div>
      </body>
    </html>
  );
}
