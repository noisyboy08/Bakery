"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Star, ShoppingBag, Filter, ArrowLeft } from "lucide-react";
import { products, categories } from "@/lib/data";
import { useCart } from "@/components/CartProvider";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let result = products;

    // Filter by category
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result = [...result].sort((a, b) => b.id - a.id);
        break;
      default: // popular - by reviews count
        result = [...result].sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <main className="bg-brand-cream min-h-screen">
      {/* Hero */}
      <div className="bg-brand-brown bg-dots py-10 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-4 sm:mb-6 transition">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="font-fredoka text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            Our <span className="text-brand-yellow">Products</span>
          </h1>
          <p className="text-white/60 max-w-md mx-auto text-sm sm:text-base">
            Browse our complete collection of freshly baked treats and order your favorites.
          </p>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-brown/40" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border-2 border-card-beige rounded-full pl-11 pr-4 py-3 text-brand-brown placeholder:text-brand-brown/30 focus:outline-none focus:border-brand-yellow transition"
            />
          </div>
          <div className="flex items-center gap-3">
            <Filter size={18} className="text-brand-brown/40 flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto border-2 border-card-beige rounded-full px-4 py-3 text-brand-brown text-sm focus:outline-none focus:border-brand-yellow transition bg-white"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>

        {/* Category Pills - horizontally scrollable on mobile */}
        <div className="flex gap-2 mb-8 sm:mb-10 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition whitespace-nowrap flex-shrink-0 ${
                activeCategory === cat
                  ? "bg-brand-brown text-white"
                  : "bg-white text-brand-brown hover:bg-card-beige"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 sm:py-20">
            <p className="text-5xl sm:text-6xl mb-4">🔍</p>
            <h3 className="font-fredoka text-xl sm:text-2xl font-bold text-brand-brown mb-2">
              No products found
            </h3>
            <p className="text-brand-brown-light text-sm">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl sm:rounded-4xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 shadow-sm hover:shadow-md"
              >
                <Link href={`/products/${product.slug}`}>
                  <div className="bg-card-beige p-4 sm:p-6 flex items-center justify-center min-h-[140px] sm:min-h-[200px] relative">
                    {product.badge && (
                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-brand-brown text-white text-[8px] sm:text-[10px] font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                        {product.badge}
                      </span>
                    )}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-24 h-24 sm:w-32 sm:h-32 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </Link>
                <div className="p-3 sm:p-5">
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="font-fredoka text-sm sm:text-lg font-semibold text-brand-brown mb-0.5 sm:mb-1 hover:text-brand-brown-light transition leading-tight">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-brand-brown/50 text-[10px] sm:text-xs mb-2 sm:mb-3">{product.category}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-2 sm:mb-3">
                    <Star size={12} className="text-brand-yellow fill-brand-yellow" />
                    <span className="text-brand-brown text-xs sm:text-sm font-semibold">{product.rating}</span>
                    <span className="text-brand-brown/40 text-[10px] sm:text-xs hidden xs:inline">({product.reviews})</span>
                  </div>

                  {/* Price & Add to Cart */}
                  <div className="flex items-center justify-between gap-1">
                    <div className="min-w-0">
                      <span className="font-fredoka text-sm sm:text-lg font-bold text-brand-brown">
                        ₹{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-brand-brown/40 text-[10px] sm:text-sm line-through ml-1 sm:ml-2">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                        addedId === product.id
                          ? "bg-green-500 text-white scale-110"
                          : "bg-brand-yellow text-brand-brown hover:brightness-110"
                      }`}
                    >
                      {addedId === product.id ? "✓" : <ShoppingBag size={14} />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-brand-brown/40 text-xs sm:text-sm mt-8 sm:mt-10">
          Showing {filtered.length} of {products.length} products
        </p>
      </div>
    </main>
  );
}
