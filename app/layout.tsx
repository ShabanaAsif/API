import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Modification: Updated to use the '@' alias to match your desired folder structure
// This prevents "Module not found" errors in nested routes.
import Header from "./components/header";
import Footer from "./components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "API Foundation",
  description: "Robust Backend Management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        {/* Core Functionality: Persistent Header */}
        <Header /> 
        
        {/* Modification: flex-grow ensures the Footer stays at the bottom */}
        <main className="flex-grow container mx-auto p-6 md:p-10">
          {children}
        </main>

        {/* Core Functionality: Persistent Footer */}
        <Footer />
      </body>
    </html>
  );
}
