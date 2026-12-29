import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./lib/AuthContext";
import { SchoolProvider } from "./context/SchoolContext";
import { BrandingSync } from "./components/BrandingSync";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SchoolHive · St. Mary's Convent School",
  description: "The smarter way to run your school.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SchoolProvider>
          <AuthProvider>
            <BrandingSync />
            {children}
          </AuthProvider>
        </SchoolProvider>
      </body>
    </html>
  );
}
