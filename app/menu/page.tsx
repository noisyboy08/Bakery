"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { menuData } from "@/lib/data";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <main className="bg-brand-cream min-h-screen">
      {/* Hero */}
      <div className="bg-brand-brown bg-dots py-10 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-4 sm:mb-6 transition">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="font-fredoka text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            Our <span className="text-brand-yellow">Menu</span>
          </h1>
          <p className="text-white/60 max-w-md mx-auto text-sm sm:text-base">
            Explore our full menu of freshly prepared dishes, pastries, and drinks.
          </p>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Category Tabs - horizontal scroll on mobile */}
        <div className="flex gap-2 sm:gap-3 mb-8 sm:mb-12 sm:justify-center sm:flex-wrap overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
          {menuData.map((cat, idx) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(idx)}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex-shrink-0 ${
                activeCategory === idx
                  ? "bg-brand-brown text-white shadow-lg scale-105"
                  : "bg-white text-brand-brown hover:bg-card-beige"
              }`}
            >
              <span className="text-base sm:text-lg">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items - Show active category */}
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 sm:gap-3 mb-5 sm:mb-8">
            <span className="text-3xl sm:text-4xl">{menuData[activeCategory].icon}</span>
            <h2 className="font-fredoka text-xl sm:text-2xl md:text-3xl font-bold text-brand-brown">
              {menuData[activeCategory].label}
            </h2>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {menuData[activeCategory].items.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-center gap-3 sm:gap-5 hover:shadow-md transition group"
              >
                {/* Icon placeholder */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-card-beige rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 text-xl sm:text-2xl group-hover:scale-110 transition-transform">
                  {menuData[activeCategory].icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start sm:items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1 flex-wrap">
                    <h3 className="font-fredoka font-semibold text-brand-brown text-sm sm:text-lg leading-tight">
                      {item.name}
                    </h3>
                    {item.badge && (
                      <span className="bg-brand-yellow/20 text-brand-brown text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-brand-brown/50 text-xs sm:text-sm line-clamp-2">{item.description}</p>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="font-fredoka text-base sm:text-xl font-bold text-brand-brown">
                    ₹{item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Categories Overview */}
        <div className="mt-12 sm:mt-20">
          <h2 className="font-fredoka text-xl sm:text-2xl md:text-3xl font-bold text-brand-brown text-center mb-6 sm:mb-10">
            Full Menu Overview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {menuData.map((cat, idx) => (
              <button
                key={cat.label}
                onClick={() => {
                  setActiveCategory(idx);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-white rounded-3xl sm:rounded-4xl p-4 sm:p-6 hover:shadow-lg transition group text-left"
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <span className="text-2xl sm:text-3xl">{cat.icon}</span>
                  <h3 className="font-fredoka text-base sm:text-xl font-bold text-brand-brown group-hover:text-brand-brown-light transition">
                    {cat.label}
                  </h3>
                </div>
                <ul className="space-y-1.5 sm:space-y-2">
                  {cat.items.map((item) => (
                    <li key={item.name} className="flex justify-between text-xs sm:text-sm">
                      <span className="text-brand-brown/70 truncate mr-3">{item.name}</span>
                      <span className="font-semibold text-brand-brown flex-shrink-0">₹{item.price}</span>
                    </li>
                  ))}
                </ul>
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10 sm:mt-16">
          <p className="text-brand-brown/50 text-xs sm:text-sm mb-3 sm:mb-4">Want to enjoy our menu at the bakery?</p>
          <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
            <Link
              href="/book"
              className="bg-brand-yellow text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:brightness-110 transition"
            >
              Book a Table
            </Link>
            <Link
              href="/products"
              className="border-2 border-brand-brown text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:bg-brand-brown hover:text-white transition"
            >
              Order Online
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
