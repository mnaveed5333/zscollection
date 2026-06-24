"use client";
import { useRef } from "react";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProductCard from "@/components/product/ProductCard";

export default function NewArrivals() {
  const scrollContainerRef = useRef(null);

  const products = [
    { id: 1, title: "Linen Blend Shirt", price: "PKR 4,290", rating: 5, reviews: 24, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=500" },
    { id: 2, title: "Floral Lawn Suit", price: "PKR 5,490", rating: 5, reviews: 31, image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=500" },
    { id: 3, title: "Polo Regular Fit", price: "PKR 3,190", rating: 5, reviews: 18, image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=500" },
    { id: 4, title: "Embroidered Lawn Suit", price: "PKR 6,290", rating: 5, reviews: 27, image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=500" },
    { id: 5, title: "Casual Cotton Chino", price: "PKR 3,890", rating: 5, reviews: 12, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=500" },
    { id: 6, title: "Classic Denim Jacket", price: "PKR 7,490", rating: 5, reviews: 19, image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=500" }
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
            Just Landed
          </p>
          <h2 className="text-3xl font-serif text-dark-text tracking-wide">New Arrivals</h2>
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
        {products.map((product) => (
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