"use client";

import { useState, useMemo } from "react";
import Breadcrumb from "@/components/women/Breadcrumb";
import CategorySidebar from "@/components/women/CategorySidebar";
import SortDropdown from "@/components/women/SortDropdown";
import ProductGrid from "@/components/women/ProductGrid";
import Pagination from "@/components/women/Pagination";

const PRODUCTS_PER_PAGE = 16;

// Separate discounted product list — replace with your real sale data (API / DB)
const SALE_PRODUCTS = [
  {
    id: 101,
    title: "Classic Cotton Kurta",
    originalPrice: 3990,
    salePrice: 2790,
    gender: "Men",
    season: "Summer",
    category: "Kurta",
    image: "/products/men-cotton-kurta.jpg",
  },
  {
    id: 102,
    title: "Wool Blend Overcoat",
    originalPrice: 14490,
    salePrice: 10990,
    gender: "Men",
    season: "Winter",
    category: "Coats",
    image: "/products/men-wool-overcoat.jpg",
  },
  {
    id: 103,
    title: "Embroidered Lawn Suit",
    originalPrice: 6490,
    salePrice: 4490,
    gender: "Women",
    season: "Summer",
    category: "Kurta",
    image: "/products/embroidered-lawn-suit.jpg",
  },
  {
    id: 104,
    title: "Pashmina Shawl",
    originalPrice: 3290,
    salePrice: 2290,
    gender: "Women",
    season: "Winter",
    category: "Trousers",
    image: "/products/pashmina-shawl.jpg",
  },
  // ...add the rest of your sale products here
];

function formatPKR(amount) {
  return `PKR ${amount.toLocaleString()}`;
}

export default function SalePage() {
  const [filters, setFilters] = useState({
    gender: [],
    season: [],
    category: [],
    size: [],
    minPrice: 0,
    maxPrice: 15000,
  });
  const [sortBy, setSortBy] = useState("latest");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let result = [...SALE_PRODUCTS];

    if (filters.gender?.length) {
      result = result.filter((p) => filters.gender.includes(p.gender));
    }
    if (filters.season?.length) {
      result = result.filter((p) => filters.season.includes(p.season));
    }
    if (filters.category?.length) {
      result = result.filter((p) => filters.category.includes(p.category));
    }
    result = result.filter(
      (p) =>
        p.salePrice >= (filters.minPrice ?? 0) &&
        p.salePrice <= (filters.maxPrice ?? 15000)
    );

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.salePrice - b.salePrice);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.salePrice - a.salePrice);
    }

    // Map to the shape ProductCard/ProductGrid expect, plus discount info
    return result.map((p) => ({
      ...p,
      price: formatPKR(p.salePrice),
      originalPriceLabel: formatPKR(p.originalPrice),
      discountPercent: Math.round(
        ((p.originalPrice - p.salePrice) / p.originalPrice) * 100
      ),
    }));
  }, [filters, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const handleAddToCart = (product) => {
    console.log("Add to cart:", product);
  };

  const handleToggleWishlist = (product) => {
    console.log("Toggle wishlist:", product);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-light-bg min-h-screen">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb label="Sale" />

        <h1 className="font-serif text-4xl sm:text-5xl text-dark-text mb-2">
          Sale
        </h1>
        <p className="text-mid-text text-sm mb-8">
          Up to 40% off — Men & Women, Summer & Winter
        </p>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar — Gender filter enabled here only */}
          <div className="w-full lg:w-64 shrink-0">
            <CategorySidebar filters={filters} setFilters={setFilters} showGender />
          </div>

          {/* Main content */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-mid-text">
                Showing {filteredProducts.length} results
              </p>
              <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
            </div>

            <ProductGrid
              products={paginatedProducts}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}