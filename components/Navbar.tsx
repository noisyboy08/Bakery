"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Search, ShoppingBag, X, Menu } from "lucide-react";
import { useCart } from "./CartProvider";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "PRODUCTS", href: "/products" },
  { label: "MENU", href: "/menu" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useCart();
  const router = useRouter();
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close search on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    if (searchOpen) {
      document.addEventListener("keydown", handleEsc);
      // Prevent body scroll
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [searchOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <header className="bg-brand-brown bg-dots sticky top-0 z-50">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex items-center justify-between py-3 sm:py-4">
          {/* Logo */}
          <Link href="/" className="font-dancing text-white text-2xl sm:text-3xl font-bold">
            Bakelpv
          </Link>

          {/* Center Links */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[10px] md:text-xs font-bold tracking-[0.15em] md:tracking-[0.2em] transition-colors ${
                  pathname === link.href
                    ? "text-brand-yellow"
                    : "text-white/80 hover:text-brand-yellow"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-white hover:text-brand-yellow transition-colors p-2"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            <Link href="/cart" className="text-white hover:text-brand-yellow transition-colors relative p-2">
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-brand-yellow text-brand-brown text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link
              href="/book"
              className="hidden sm:inline-block bg-brand-yellow text-brand-brown rounded-full px-4 sm:px-6 py-2 sm:py-2.5 font-bold text-xs sm:text-sm hover:brightness-110 transition"
            >
              Book a Table
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white hover:text-brand-yellow transition-colors p-2"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Full screen overlay */}
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 top-[56px] bg-brand-brown z-40 overflow-y-auto">
            <nav className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-base font-bold tracking-[0.1em] py-4 px-4 rounded-2xl transition-colors ${
                    pathname === link.href
                      ? "text-brand-yellow bg-white/5"
                      : "text-white/80 hover:text-brand-yellow hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="bg-brand-yellow text-brand-brown rounded-full px-6 py-3.5 font-bold text-sm text-center hover:brightness-110 transition mt-4"
              >
                Book a Table
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] bg-brand-brown/95 flex items-start justify-center pt-[15vh] sm:pt-[20vh]">
          <div className="w-full max-w-2xl px-4 sm:px-6">
            <div className="flex justify-end mb-6 sm:mb-8">
              <button
                onClick={() => setSearchOpen(false)}
                className="text-white/60 hover:text-white transition p-2"
                aria-label="Close search"
              >
                <X size={28} />
              </button>
            </div>
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for cakes, cookies..."
                  className="w-full bg-transparent border-b-2 border-white/30 focus:border-brand-yellow text-white text-xl sm:text-2xl md:text-3xl font-fredoka py-3 sm:py-4 outline-none placeholder:text-white/30 transition-colors"
                  autoFocus
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-white/60 hover:text-brand-yellow transition p-2"
                >
                  <Search size={24} />
                </button>
              </div>
              <p className="text-white/40 text-xs sm:text-sm mt-3 sm:mt-4">
                Press Enter to search or Esc to close
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
