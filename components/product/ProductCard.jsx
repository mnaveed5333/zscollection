"use client";
import Link from "next/link";
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product, onToggleWishlist }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistClick = () => {
    toggleWishlist(product);
    onToggleWishlist?.(product);
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="min-w-[calc(50%-8px)] sm:min-w-[calc(33.333%-16px)] lg:min-w-[calc(25%-18px)] flex flex-col group relative bg-[#f3f1ec] overflow-hidden">
      <div className="relative aspect-square w-full overflow-hidden bg-white border border-dark-text/[0.08] mb-2">
        <Link href={`/product/${product.id}`} className="absolute inset-0 z-0">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        </Link>
        <span className="absolute top-2.5 left-2.5 z-10 text-[9px] uppercase tracking-widest font-semibold bg-gold text-white px-2 py-1">
          Bestseller
        </span>
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2.5 right-2.5 z-10 p-2 bg-white/90 hover:bg-white transition-all duration-200 cursor-pointer ${inWishlist ? "text-gold" : "text-mid-text hover:text-gold"}`}
          aria-label="Add to wishlist"
        >
          <FiHeart className="w-3.5 h-3.5" fill={inWishlist ? "currentColor" : "none"} />
        </button>
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center gap-2 bg-dark-text text-white text-[10px] font-semibold uppercase tracking-widest py-2.5 transition-colors duration-200 hover:bg-gold cursor-pointer"
        >
          <FiShoppingBag className="w-3 h-3" />
          Add to Cart
        </button>
      </div>
      <div className="flex flex-col px-1">
        <Link href={`/product/${product.id}`} className="font-sans text-[13px] font-medium text-mid-text mb-0.5 hover:text-gold transition-colors truncate">
          {product.title}
        </Link>
        <p className="font-sans text-xl font-bold text-dark-text mb-1.5">{product.price}</p>
        <Link href={`/product/${product.id}`} className="font-sans block w-full text-center text-[10px] font-semibold uppercase tracking-widest text-dark-text border border-dark-text/20 py-2 transition-colors duration-200 hover:bg-gold hover:text-white hover:border-gold">
          View Details
        </Link>
      </div>
    </div>
  );
}