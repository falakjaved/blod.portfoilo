// src/app/layout.tsx
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Falak Javed - Bold Portfolio",
  description: "Dark theme unique portfolio website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-gray-100 flex min-h-screen">
        {/* Sidebar Navbar */}
        <aside className="hidden md:flex md:flex-col w-64 border-r border-gray-800 p-6 sticky top-0 h-screen">
          <h1 className="text-2xl font-extrabold mb-8 text-purple-400">Falak Javed</h1>
          <nav className="flex flex-col gap-4 font-medium">
            <Link href="/" className="hover:text-purple-400">Home</Link>
            <Link href="/about" className="hover:text-purple-400">About</Link>
            <Link href="/projects" className="hover:text-purple-400">Projects</Link>
            <Link href="/contact" className="hover:text-purple-400">Contact</Link>
          </nav>
          <div className="mt-auto flex gap-4 text-lg">
            <a href="https://www.linkedin.com/in/falakjavad-javed-7288b5387" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="hover:text-cyan-400">
              LinkedIn
            </a>
            <a href="https://github.com/falakjaved" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="hover:text-pink-400">
              GitHub
            </a>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">{children}</main>
      </body>
    </html>
  );
}
