"use client";
import { useRef } from "react";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProductCard from "@/components/product/ProductCard";

export default function Bestsellers() {
  const scrollContainerRef = useRef(null);

  const bestProducts = [
    { id: 1, title: "Linen Regular Shirt", price: "PKR 4,290", rating: 5, reviews: 21, image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=500" },
    { id: 2, title: "Embroidered Suit", price: "PKR 6,490", rating: 5, reviews: 29, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=500" },
    { id: 3, title: "Knitted Polo Shirt", price: "PKR 3,590", rating: 5, reviews: 16, image: "https://images.unsplash.com/photo-1625910513397-a400ecdf284c?q=80&w=500" },
    { id: 4, title: "Chiffon Printed Suit", price: "PKR 5,990", rating: 5, reviews: 17, image: "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=500" },
    { id: 5, title: "Wool Blend Jacket", price: "PKR 8,990", rating: 5, reviews: 17, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=500" },
    { id: 6, title: "Printed Lawn Suit", price: "PKR 4,690", rating: 5, reviews: 23, image: "https://images.unsplash.com/photo-1561365264-afe42f59df7f?q=80&w=500" }
  ];

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340; // Synchronized perfectly with the cards dimensions
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const handleAddToCart = (product) => {
    // Wire up to real cart logic/context here
    console.log("Add to cart:", product);
  };

  const handleToggleWishlist = (product) => {
    // Wire up to real wishlist logic/context here
    console.log("Toggle wishlist:", product);
  };

  return (
    <section className="max-w-[1440px] mx-auto px-8 sm:px-12 lg:px-16 xl:px-20 py-12 relative group">

      {/* Header Section */}
      <div className="flex justify-between items-baseline mb-8">
        <div>
          <p className="font-sans text-[12px] font-semibold tracking-[0.22em] uppercase text-gold mb-2">
            Customer Favorites
          </p>
          <h2 className="text-3xl font-serif text-dark-text tracking-wide">Bestsellers</h2>
        </div>
        <div className="flex items-center space-x-6">
          <Link
            href="/shop"
            className="text-xs font-semibold text-mid-text hover:text-gold flex items-center gap-1 transition-colors uppercase tracking-widest"
          >
            View All <span className="text-sm">&rarr;</span>
          </Link>
          <div className="flex space-x-2">
            <button
              onClick={() => handleScroll("left")}
              aria-label="Scroll Left"
              className="p-2 rounded-full border border-gold/30 bg-cream hover:bg-dark-text hover:border-dark-text hover:text-white text-mid-text transition-all duration-200 cursor-pointer"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll("right")}
              aria-label="Scroll Right"
              className="p-2 rounded-full border border-gold/30 bg-cream hover:bg-dark-text hover:border-dark-text hover:text-white text-mid-text transition-all duration-200 cursor-pointer"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Scroller Container */}
      <div
        ref={scrollContainerRef}
        className="flex space-x-4 sm:space-x-6 overflow-x-auto no-scrollbar scroll-smooth pb-6"
      >
        {bestProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        ))}
      </div>
    </section>
  );
}