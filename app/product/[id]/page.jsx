"use client";

import { useState } from "react";
import { FiSearch, FiHeart, FiUser, FiShoppingBag, FiTruck, FiRefreshCw, FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const colors = [
  { name: "Peach Floral", hex: "#f3c9a8", ring: true },
  { name: "Sky Blue", hex: "#7ea8c4" },
  { name: "Mustard", hex: "#c9971a" },
  { name: "Olive", hex: "#7a8450" },
  { name: "Lilac", hex: "#b9a3c9" },
];

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

const images = [
  "/products/floral-1.jpg",
  "/products/floral-2.jpg",
  "/products/floral-3.jpg",
  "/products/floral-4.jpg",
];

const tabs = ["Description", "Size Guide", "Care Instructions", "Reviews (28)"];

export default function ProductDetailPage() {
  const [mainImage, setMainImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("Peach Floral");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");

  return (
    <div className="bg-cream min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-6 text-[13px] text-mid-text flex items-center gap-2">
        <span className="hover:text-gold cursor-pointer">Home</span>
        <span>›</span>
        <span className="hover:text-gold cursor-pointer">Women</span>
        <span>›</span>
        <span className="text-dark-text">Summer Dresses</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* LEFT: Gallery */}
        <div>
          <div className="relative aspect-[3/4] w-full bg-white rounded-sm overflow-hidden border border-dark-text/[0.08]">
            <img
              src={images[mainImage]}
              alt="Floral Lawn Dress"
              className="h-full w-full object-cover object-center"
            />
            <button className="absolute top-3 right-3 bg-white/90 p-2 rounded-full text-mid-text hover:text-gold">
              <FiSearch className="w-4 h-4" />
            </button>
          </div>

          <div className="relative mt-3 flex items-center gap-3">
            <button
              onClick={() => setMainImage((p) => Math.max(0, p - 1))}
              className="hidden sm:flex items-center justify-center p-1 text-mid-text hover:text-gold"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-3 flex-1 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(i)}
                  className={`relative aspect-square w-20 shrink-0 rounded-sm overflow-hidden border-2 transition-colors ${
                    mainImage === i ? "border-gold" : "border-transparent"
                  }`}
                >
                  <img src={img} alt={`thumb-${i}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            <button
              onClick={() => setMainImage((p) => Math.min(images.length - 1, p + 1))}
              className="hidden sm:flex items-center justify-center p-1 text-mid-text hover:text-gold"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* RIGHT: Info */}
        <div className="flex flex-col">
          <span className="inline-block w-fit text-[10px] uppercase tracking-widest font-semibold bg-gold text-white px-2.5 py-1 rounded-xs mb-3">
            Summer 2025
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl text-dark-text mb-2">
            Floral Lawn Dress
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-[13px] text-mid-text">(28 Reviews)</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-dark-text">PKR 3,499</span>
            <span className="text-base text-mid-text line-through">PKR 4,500</span>
            <span className="text-[10px] font-semibold uppercase tracking-widest bg-gold text-white px-2 py-1 rounded-xs">
              Sale
            </span>
          </div>

          <p className="text-[14px] text-mid-text leading-relaxed mb-6 max-w-md">
            Elegant floral printed lawn dress with a soft and breathable fabric.
            Perfect for summer days and casual outings.
          </p>

          {/* Color */}
          <div className="mb-5">
            <p className="text-[13px] font-semibold text-dark-text mb-2">
              Color: <span className="font-normal text-mid-text">{selectedColor}</span>
            </p>
            <div className="flex items-center gap-2.5">
              {colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    selectedColor === c.name ? "border-gold ring-2 ring-gold/30" : "border-transparent"
                  }`}
                  style={{ backgroundColor: c.hex }}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mb-6">
            <p className="text-[13px] font-semibold text-dark-text mb-2">
              Size: <span className="font-normal text-mid-text">{selectedSize}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`w-12 h-10 flex items-center justify-center text-[13px] font-medium border rounded-sm transition-colors ${
                    selectedSize === s
                      ? "border-gold text-gold bg-gold/5"
                      : "border-dark-text/15 text-dark-text hover:border-gold"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <p className="text-[13px] font-semibold text-dark-text mb-2">Quantity:</p>
            <div className="flex items-center w-fit border border-dark-text/15 rounded-sm">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-dark-text hover:bg-light-bg"
              >
                −
              </button>
              <span className="w-10 h-10 flex items-center justify-center text-[14px] font-medium text-dark-text border-x border-dark-text/15">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-dark-text hover:bg-light-bg"
              >
                +
              </button>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3 mb-6">
            <button className="flex items-center justify-center gap-2 bg-gold text-white text-[13px] font-semibold uppercase tracking-widest py-3.5 rounded-sm hover:bg-gold-light transition-colors">
              <FiShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
            <button className="bg-dark-text text-white text-[13px] font-semibold uppercase tracking-widest py-3.5 rounded-sm hover:bg-black transition-colors">
              Buy Now
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-col gap-2 text-[13px] text-mid-text">
            <div className="flex items-center gap-2">
              <FiTruck className="w-4 h-4" />
              Free delivery on orders above PKR 2000
            </div>
            <div className="flex items-center gap-2">
              <FiRefreshCw className="w-4 h-4" />
              7-day easy return
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex gap-8 border-b border-dark-text/10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-[12px] font-semibold uppercase tracking-widest transition-colors relative ${
                activeTab === tab ? "text-dark-text" : "text-mid-text hover:text-dark-text"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute left-0 -bottom-px w-full h-[2px] bg-gold" />
              )}
            </button>
          ))}
        </div>

        <div className="bg-white border border-dark-text/[0.08] rounded-sm p-6 mt-0 text-[14px] text-mid-text leading-relaxed">
          {activeTab === "Description" && (
            <>
              <p className="mb-4">
                This floral lawn dress is designed for effortless elegance. Made from premium
                quality lawn fabric, it features a soft texture, beautiful floral print and a
                relaxed fit that keeps you comfortable all day long. Ideal for summer gatherings,
                brunches and everyday wear.
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Premium quality lawn fabric</li>
                <li>Floral digital print</li>
                <li>Lightweight and breathable</li>
                <li>Comfortable relaxed fit</li>
              </ul>
            </>
          )}
          {activeTab === "Size Guide" && <p>Size guide content goes here.</p>}
          {activeTab === "Care Instructions" && <p>Care instructions content goes here.</p>}
          {activeTab === "Reviews (28)" && <p>Reviews content goes here.</p>}
        </div>
      </div>
    </div>
  );
}