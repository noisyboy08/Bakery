"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Star, ShoppingBag, ArrowLeft, Search } from "lucide-react";
import { products } from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import { useState, Suspense } from "react";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<number | null>(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.longDescription && p.longDescription.toLowerCase().includes(q))
    );
  }, [query]);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <main className="bg-brand-cream min-h-screen">
      {/* Header */}
      <div className="bg-brand-brown bg-dots py-10 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-4 sm:mb-6 transition">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            <Search size={28} className="inline mr-2 text-brand-yellow sm:hidden" />
            <Search size={36} className="inline mr-3 text-brand-yellow hidden sm:inline" />
            Search Results
          </h1>
          {query && (
            <p className="text-white/60 text-sm sm:text-base">
              Showing results for &ldquo;<span className="text-brand-yellow font-semibold">{query}</span>&rdquo;
            </p>
          )}
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {!query.trim() ? (
          <div className="text-center py-16 sm:py-20">
            <p className="text-5xl sm:text-6xl mb-4">🔍</p>
            <h3 className="font-fredoka text-xl sm:text-2xl font-bold text-brand-brown mb-2">
              Enter a search term
            </h3>
            <p className="text-brand-brown-light text-sm mb-6">
              Use the search bar in the navigation to find products.
            </p>
            <Link
              href="/products"
              className="bg-brand-yellow text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:brightness-110 transition"
            >
              Browse All Products
            </Link>
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-16 sm:py-20">
            <p className="text-5xl sm:text-6xl mb-4">😕</p>
            <h3 className="font-fredoka text-xl sm:text-2xl font-bold text-brand-brown mb-2">
              No results found
            </h3>
            <p className="text-brand-brown-light text-sm mb-6">
              We couldn&apos;t find anything matching &ldquo;{query}&rdquo;. Try a different search term.
            </p>
            <Link
              href="/products"
              className="bg-brand-yellow text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:brightness-110 transition"
            >
              Browse All Products
            </Link>
          </div>
        ) : (
          <>
            <p className="text-brand-brown/50 text-xs sm:text-sm mb-6 sm:mb-8">
              Found {results.length} result{results.length !== 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {results.map((product) => (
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
                    <div className="flex items-center gap-1 mb-2 sm:mb-3">
                      <Star size={12} className="text-brand-yellow fill-brand-yellow" />
                      <span className="text-brand-brown text-xs sm:text-sm font-semibold">{product.rating}</span>
                      <span className="text-brand-brown/40 text-[10px] sm:text-xs hidden xs:inline">({product.reviews})</span>
                    </div>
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
          </>
        )}
      </div>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main className="bg-brand-cream min-h-screen flex items-center justify-center">
          <p className="text-brand-brown font-fredoka text-xl">Loading...</p>
        </main>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
