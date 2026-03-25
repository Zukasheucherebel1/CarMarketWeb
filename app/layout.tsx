import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "CarMarket - Premium Cars Marketplace",
  description:
    "Browse, compare, and book test drives for premium vehicles. Sports cars, luxury SUVs, electric vehicles, and more.",
  keywords: ["cars", "marketplace", "buy cars", "test drive", "premium vehicles"],
  openGraph: {
    title: "CarMarket - Premium Cars Marketplace",
    description: "Browse, compare, and book test drives for premium vehicles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#f5f6f8] text-[#0d1b2a] antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-[#1a73e8] rounded-xl flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 17h14v-2l-1-4H6L5 15v2z" />
              <circle cx="7.5" cy="17.5" r="1.5" />
              <circle cx="16.5" cy="17.5" r="1.5" />
              <path d="M14 7l-2-4H8L6 7" />
            </svg>
          </div>
          <span className="text-lg font-extrabold tracking-tight">
            Car<span className="text-[#1a73e8]">Market</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-[#1a73e8] transition-colors">Home</Link>
          <a href="#inventory" className="text-sm font-semibold text-gray-600 hover:text-[#1a73e8] transition-colors">Inventory</a>
          <a href="#categories" className="text-sm font-semibold text-gray-600 hover:text-[#1a73e8] transition-colors">Categories</a>
          <a href="#about" className="text-sm font-semibold text-gray-600 hover:text-[#1a73e8] transition-colors">About</a>
        </div>
        <a
          href="#inventory"
          className="bg-[#1a73e8] text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-[#1557b0] transition-colors shadow-lg shadow-blue-500/20"
        >
          Browse Cars
        </a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d1b2a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[#1a73e8] rounded-xl flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 17h14v-2l-1-4H6L5 15v2z" />
                  <circle cx="7.5" cy="17.5" r="1.5" />
                  <circle cx="16.5" cy="17.5" r="1.5" />
                </svg>
              </div>
              <span className="text-lg font-extrabold">CarMarket</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted marketplace for premium vehicles. Find your dream car today.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <a href="#inventory" className="hover:text-white transition-colors">Inventory</a>
              <a href="#categories" className="hover:text-white transition-colors">Categories</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Categories</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <span>Sports Cars</span>
              <span>Luxury SUVs</span>
              <span>Electric Vehicles</span>
              <span>Sedans & Trucks</span>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <span>sales@carmarket.com</span>
              <span>+1 (555) 123-4567</span>
              <span>Mon - Sat: 9AM - 7PM</span>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700/50 mt-12 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} CarMarket. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
