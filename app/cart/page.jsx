"use client";

import Link from "next/link";
import { FiShoppingBag, FiArrowLeft } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import CartTable from "@/components/cart/CartTable";
import OrderSummary from "@/components/cart/OrderSummary";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();

  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-cream">
        <FiShoppingBag className="w-12 h-12 text-gold/40 mb-5 animate-pulse" />
        <h1 className="font-serif text-2xl sm:text-3xl text-dark-text mb-3 font-normal">Your cart is empty</h1>
        <p className="font-sans text-sm text-mid-text mb-8 max-w-xs leading-relaxed">
          Discover our curated seasonal items to build your personal collection.
        </p>
        <Link 
          href="/" 
          className="font-sans bg-gold text-white text-[12px] font-semibold uppercase tracking-widest px-8 py-4 hover:bg-gold-light transition-all duration-300 rounded-none shadow-xs"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream py-14 sm:py-20 selection:bg-gold/10 selection:text-gold">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24">
        
        {/* Page Title */}
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-text mb-12 font-normal tracking-wide">
          Your Cart <span className="font-sans text-mid-text text-sm sm:text-base font-light tracking-normal">({cart.length} items)</span>
        </h1>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Left Side: Items Table Component */}
          <div className="lg:col-span-2">
            <CartTable 
              items={cart} 
              onRemove={removeFromCart} 
              onUpdateQuantity={updateQuantity} 
            />

            <Link 
              href="/" 
              className="inline-flex items-center gap-2.5 font-sans text-[11px] uppercase tracking-widest text-mid-text hover:text-gold transition-colors duration-200 mt-8 group"
            >
              <FiArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
              Continue Shopping
            </Link>
          </div>

          {/* Right Side: Order Summary Card Component */}
          <div className="lg:col-span-1 lg:sticky lg:top-8">
            <OrderSummary subtotal={subtotal} />
          </div>

        </div>
      </div>
    </div>
  );
}