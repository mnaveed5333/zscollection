"use client";
import Link from "next/link";
import { FiHeart } from "react-icons/fi";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { wishlist, clearWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
        <FiHeart className="w-12 h-12 text-mid-text/30 mb-4" />
        <h1 className="font-serif text-2xl text-dark-text mb-2">
          Your wishlist is empty
        </h1>
        <p className="text-[14px] text-mid-text mb-6 max-w-sm">
          Save items you love by tapping the heart icon on any product.
        </p>
        <Link
          href="/"
          className="bg-gold text-white text-[13px] font-semibold uppercase tracking-widest px-6 py-3 hover:bg-gold-light transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl text-dark-text">
          My Wishlist <span className="text-mid-text text-lg">({wishlist.length})</span>
        </h1>
        <button
          onClick={clearWishlist}
          className="font-sans text-[12px] font-semibold uppercase tracking-widest text-mid-text hover:text-gold transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishlist.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}