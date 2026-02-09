"use client";

import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative" id="contact">
      {/* CTA Bridge Section */}
      <div className="bg-brand-cream relative pb-12 sm:pb-16 md:pb-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 sm:py-12 text-center relative z-20">
          <p className="text-brand-brown/60 text-xs sm:text-sm uppercase tracking-widest mb-2">
            Ready To Find Your Next
          </p>
          <h3 className="font-fredoka text-2xl sm:text-3xl md:text-4xl font-bold text-brand-brown mb-4 sm:mb-6">
            Favorite Baked Treat?
          </h3>
          <Link
            href="/menu"
            className="bg-brand-yellow text-brand-brown rounded-full px-8 sm:px-10 py-3 sm:py-3.5 font-bold text-sm inline-block hover:brightness-110 transition z-10 relative"
          >
            Explore Our Menu
          </Link>
        </div>
      </div>

      {/* Footer wave */}
      <div className="relative w-full leading-[0]">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path d="M0 0 L0 24 C 360 56 1080 56 1440 24 L1440 0 Z" fill="#FFFCF5" />
          <path d="M0 24 C 360 56 1080 56 1440 24 L1440 80 L0 80 Z" fill="#2B1B18" />
        </svg>
      </div>

      {/* Footer Content */}
      <div className="bg-brand-brown bg-dots relative">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-8">
          {/* Footer cake image - hidden on small mobile */}
          <div className="absolute left-4 md:left-6 -top-20 md:-top-28 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 pointer-events-none z-0 hidden sm:block">
            <img
              src="/img/footer%20cake%20.png"
              alt=""
              className="w-full h-full object-contain object-bottom"
              aria-hidden
            />
          </div>

          {/* Footer Grid - single column on tiny screens, 2 cols on small, 4 cols on sm+ */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-[2fr_1fr_1fr_1fr] gap-8 sm:gap-10 mb-10 sm:mb-14 relative z-10">
            {/* Brand Column */}
            <div className="xs:col-span-2 sm:col-span-1">
              <h3 className="font-dancing text-3xl text-white mb-3">Bakelpv</h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                Freshly baked goodness delivered to your doorstep. Made with love, served with passion.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-fredoka text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h4>
              <ul className="space-y-2 sm:space-y-2.5">
                {[
                  { label: "Home", href: "/" },
                  { label: "About", href: "/about" },
                  { label: "Menu", href: "/menu" },
                  { label: "Products", href: "/products" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-white/50 text-sm hover:text-brand-yellow transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* About */}
            <div>
              <h4 className="font-fredoka text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">About</h4>
              <ul className="space-y-2 sm:space-y-2.5">
                {[
                  { label: "Our Story", href: "/about" },
                  { label: "Book a Table", href: "/book" },
                  { label: "Contact", href: "/contact" },
                  { label: "Products", href: "/products" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-white/50 text-sm hover:text-brand-yellow transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-fredoka text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Contact Info</h4>
              <div className="space-y-2 sm:space-y-2.5 text-white/50 text-sm">
                <p>123 Baker St, Sweet City</p>
                <p>hello@bakelpv.com</p>
                <p>+91 98765 43210</p>
              </div>
            </div>
          </div>

          {/* Large Signature + Social */}
          <div className="text-center border-t border-white/10 pt-8 sm:pt-10">
            <h2 className="font-dancing text-5xl sm:text-7xl md:text-[120px] text-white/80 mb-4 sm:mb-6 leading-none">
              Bakelpv
            </h2>
            <div className="flex justify-center gap-5 mb-4">
              <a href="#" className="text-white/50 hover:text-brand-yellow transition p-2">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/50 hover:text-brand-yellow transition p-2">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white/50 hover:text-brand-yellow transition p-2">
                <Twitter size={20} />
              </a>
            </div>
            <p className="text-white/30 text-xs">&copy; 2026 Bakelpv. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
