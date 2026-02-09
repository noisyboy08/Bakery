"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { useState } from "react";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const deliveryFee = totalPrice > 500 ? 0 : 49;
  const tax = Math.round(totalPrice * 0.05);
  const grandTotal = totalPrice + deliveryFee + tax;

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setOrderPlaced(true);
      clearCart();
      setCheckingOut(false);
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <main className="bg-brand-cream min-h-screen flex items-center justify-center px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="bg-white rounded-4xl sm:rounded-5xl p-8 sm:p-12 shadow-lg">
            <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">🎉</div>
            <h1 className="font-fredoka text-2xl sm:text-3xl font-bold text-brand-brown mb-3 sm:mb-4">
              Order Placed!
            </h1>
            <p className="text-brand-brown-light text-sm sm:text-base mb-6 sm:mb-8">
              Your order has been placed successfully! We&apos;ll start baking your treats right away.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link
                href="/"
                className="bg-brand-yellow text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:brightness-110 transition"
              >
                Back to Home
              </Link>
              <Link
                href="/products"
                className="border-2 border-brand-brown text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:bg-brand-brown hover:text-white transition"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="bg-brand-cream min-h-screen flex items-center justify-center px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">🛒</div>
          <h1 className="font-fredoka text-2xl sm:text-3xl font-bold text-brand-brown mb-3 sm:mb-4">
            Your Cart is Empty
          </h1>
          <p className="text-brand-brown-light text-sm sm:text-base mb-6 sm:mb-8">
            Looks like you haven&apos;t added any treats yet. Browse our products and find something you love!
          </p>
          <Link
            href="/products"
            className="bg-brand-yellow text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:brightness-110 transition inline-flex items-center gap-2"
          >
            <ShoppingBag size={18} /> Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-brand-cream min-h-screen">
      {/* Header */}
      <div className="bg-brand-brown bg-dots py-8 sm:py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 text-center">
          <Link href="/products" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-3 sm:mb-4 transition">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
          <h1 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Your <span className="text-brand-yellow">Cart</span>
          </h1>
          <p className="text-white/50 mt-1 sm:mt-2 text-sm">{totalItems} item{totalItems !== 1 ? "s" : ""} in your cart</p>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 sm:gap-8">
          {/* Cart Items */}
          <div className="space-y-3 sm:space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-sm"
              >
                {/* Mobile: stacked layout */}
                <div className="flex gap-3 sm:gap-5 items-center">
                  {/* Product Image */}
                  <Link href={`/products/${item.product.slug}`} className="flex-shrink-0">
                    <div className="w-16 h-16 sm:w-24 sm:h-24 bg-card-beige rounded-xl sm:rounded-2xl flex items-center justify-center">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-10 h-10 sm:w-16 sm:h-16 object-contain"
                      />
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.product.slug}`}>
                      <h3 className="font-fredoka font-semibold text-brand-brown text-sm sm:text-lg truncate hover:text-brand-brown-light transition">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="text-brand-brown/50 text-[10px] sm:text-xs">{item.product.category}</p>
                    <p className="font-fredoka font-bold text-brand-brown text-sm sm:text-base mt-0.5 sm:mt-1">
                      ₹{item.product.price}
                    </p>
                  </div>

                  {/* Remove - always visible */}
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-red-400 hover:bg-red-50 transition flex-shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Quantity + Subtotal row */}
                <div className="flex items-center justify-between mt-3 sm:mt-0 sm:hidden">
                  <div className="flex items-center border-2 border-card-beige rounded-full">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-brand-brown hover:bg-card-beige transition rounded-l-full"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center font-bold text-brand-brown text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-brand-brown hover:bg-card-beige transition rounded-r-full"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <p className="font-fredoka font-bold text-brand-brown">
                    ₹{item.product.price * item.quantity}
                  </p>
                </div>

                {/* Desktop quantity controls - inline */}
                <div className="hidden sm:flex items-center gap-5 mt-3 pl-[calc(6rem+1.25rem)]">
                  <div className="flex items-center border-2 border-card-beige rounded-full">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-brand-brown hover:bg-card-beige transition rounded-l-full"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center font-bold text-brand-brown text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-brand-brown hover:bg-card-beige transition rounded-r-full"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-fredoka font-bold text-brand-brown">
                    Subtotal: ₹{item.product.price * item.quantity}
                  </p>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-brand-brown/40 text-xs sm:text-sm hover:text-red-500 transition mt-2 sm:mt-4"
            >
              Clear entire cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-28 h-fit">
            <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 shadow-sm">
              <h2 className="font-fredoka text-lg sm:text-xl font-bold text-brand-brown mb-4 sm:mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 mb-4 sm:mb-6 text-sm">
                <div className="flex justify-between text-brand-brown/70">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-brand-brown/70">
                  <span>Delivery</span>
                  <span className={deliveryFee === 0 ? "text-green-500 font-semibold" : ""}>
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-brand-brown/70">
                  <span>Tax (5%)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="border-t-2 border-card-beige pt-3 flex justify-between font-fredoka font-bold text-base sm:text-lg text-brand-brown">
                  <span>Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>

              {deliveryFee > 0 && (
                <p className="text-xs text-brand-brown/40 mb-4">
                  Add ₹{500 - totalPrice} more for free delivery!
                </p>
              )}

              {/* Promo Code */}
              <div className="flex gap-2 mb-4 sm:mb-6">
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 border-2 border-card-beige rounded-full px-4 py-2.5 text-sm text-brand-brown placeholder:text-brand-brown/30 focus:outline-none focus:border-brand-yellow transition min-w-0"
                />
                <button className="bg-brand-brown text-white rounded-full px-4 sm:px-5 py-2.5 text-sm font-bold hover:bg-black transition flex-shrink-0">
                  Apply
                </button>
              </div>

              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                className="w-full bg-brand-yellow text-brand-brown rounded-full py-3.5 sm:py-4 font-bold text-base sm:text-lg hover:brightness-110 transition disabled:opacity-70 disabled:cursor-wait"
              >
                {checkingOut ? "Processing..." : "Proceed to Checkout"}
              </button>

              <p className="text-brand-brown/30 text-xs text-center mt-3 sm:mt-4">
                Secure checkout. Your data is safe with us.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
