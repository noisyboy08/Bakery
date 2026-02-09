"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Star, ShoppingBag, Minus, Plus, ArrowLeft, Heart, Share2, CheckCircle2 } from "lucide-react";
import { products } from "@/lib/data";
import { useCart } from "@/components/CartProvider";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = products.find((p) => p.slug === slug);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  if (!product) {
    return (
      <main className="bg-brand-cream min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🍰</p>
          <h1 className="font-fredoka text-3xl font-bold text-brand-brown mb-4">Product Not Found</h1>
          <p className="text-brand-brown-light mb-6">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href="/products"
            className="bg-brand-yellow text-brand-brown rounded-full px-8 py-3 font-bold text-sm hover:brightness-110 transition"
          >
            Browse Products
          </Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  // Get related products (same category, excluding current)
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <main className="bg-brand-cream min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-brand-cream border-b border-card-beige">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-brand-brown/50 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-brand-brown transition">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-brand-brown transition">Products</Link>
            <span>/</span>
            <span className="text-brand-brown font-medium truncate">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12 mb-12 sm:mb-20">
          {/* Product Image */}
          <div className="bg-card-beige rounded-3xl sm:rounded-4xl p-6 sm:p-10 flex items-center justify-center min-h-[250px] sm:min-h-[400px] relative">
            {product.badge && (
              <span className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-brand-brown text-white text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full">
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-red-500 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-full">
                -{discount}%
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-contain drop-shadow-xl animate-float"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <p className="text-brand-brown/50 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-1 sm:mb-2">
              {product.category}
            </p>
            <h1 className="font-fredoka text-2xl sm:text-3xl md:text-4xl font-bold text-brand-brown mb-3 sm:mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.round(product.rating)
                        ? "text-brand-yellow fill-brand-yellow"
                        : "text-brand-brown/20"
                    }
                  />
                ))}
              </div>
              <span className="text-brand-brown font-semibold">{product.rating}</span>
              <span className="text-brand-brown/40 text-sm">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-4 sm:mb-6">
              <span className="font-fredoka text-3xl sm:text-4xl font-bold text-brand-brown">
                ₹{product.price}
              </span>
              {product.originalPrice && (
                <span className="text-brand-brown/40 text-lg sm:text-xl line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-brand-brown-light text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
              {product.longDescription || product.description}
            </p>

            {/* Ingredients */}
            {product.ingredients && product.ingredients.length > 0 && (
              <div className="mb-6">
                <h3 className="font-fredoka font-semibold text-brand-brown mb-2">Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="bg-card-beige text-brand-brown text-xs px-3 py-1.5 rounded-full"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Allergens */}
            {product.allergens && product.allergens.length > 0 && (
              <div className="mb-8">
                <h3 className="font-fredoka font-semibold text-brand-brown mb-2">Allergens</h3>
                <div className="flex flex-wrap gap-2">
                  {product.allergens.map((alg) => (
                    <span
                      key={alg}
                      className="bg-red-50 text-red-600 text-xs px-3 py-1.5 rounded-full border border-red-200"
                    >
                      {alg}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="flex items-center border-2 border-card-beige rounded-full">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-brand-brown hover:bg-card-beige transition rounded-l-full"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 sm:w-12 text-center font-bold text-brand-brown text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-brand-brown hover:bg-card-beige transition rounded-r-full"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 rounded-full py-3 sm:py-3.5 font-bold text-xs sm:text-sm transition-all duration-300 ${
                  added
                    ? "bg-green-500 text-white"
                    : "bg-brand-yellow text-brand-brown hover:brightness-110"
                }`}
              >
                {added ? (
                  <>
                    <CheckCircle2 size={16} /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} /> Add to Cart
                  </>
                )}
              </button>
            </div>

            {/* Wishlist & Share */}
            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-1.5 sm:gap-2 border-2 rounded-full px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition ${
                  liked
                    ? "border-red-400 text-red-500 bg-red-50"
                    : "border-card-beige text-brand-brown hover:border-brand-brown"
                }`}
              >
                <Heart size={14} className={liked ? "fill-red-500" : ""} />
                {liked ? "Saved" : "Wishlist"}
              </button>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                }}
                className="flex items-center gap-1.5 sm:gap-2 border-2 border-card-beige text-brand-brown rounded-full px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold hover:border-brand-brown transition"
              >
                <Share2 size={14} /> Share
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-fredoka text-xl sm:text-2xl md:text-3xl font-bold text-brand-brown mb-5 sm:mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="bg-white rounded-3xl sm:rounded-4xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 shadow-sm"
                >
                  <div className="bg-card-beige p-4 sm:p-6 flex items-center justify-center min-h-[120px] sm:min-h-[160px]">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-contain group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div className="p-3 sm:p-4">
                    <h3 className="font-fredoka font-semibold text-brand-brown text-xs sm:text-sm mb-1 leading-tight">
                      {p.name}
                    </h3>
                    <p className="font-fredoka font-bold text-brand-brown text-sm">₹{p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
