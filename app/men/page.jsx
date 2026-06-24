"use client";

import { useState, useMemo } from "react";
import Breadcrumb from "@/components/women/Breadcrumb";
import CategorySidebar from "@/components/women/CategorySidebar";
import SortDropdown from "@/components/women/SortDropdown";
import ProductGrid from "@/components/women/ProductGrid";
import Pagination from "@/components/women/Pagination";

const PRODUCTS_PER_PAGE = 16;

// Replace this with your real data fetch (API / DB)
const ALL_PRODUCTS = [
  {
    id: 1,
    title: "Classic Cotton Kurta",
    price: "PKR 3,990",
    rawPrice: 3990,
    season: "Summer",
    category: "Kurtas",
    image: "/products/men-cotton-kurta.jpg",
  },
  {
    id: 2,
    title: "Wool Blend Overcoat",
    price: "PKR 14,490",
    rawPrice: 14490,
    season: "Winter",
    category: "Coats",
    image: "/products/men-wool-overcoat.jpg",
  },
  {
    id: 3,
    title: "Slim Fit Chino Trousers",
    price: "PKR 5,290",
    rawPrice: 5290,
    season: "Summer",
    category: "Trousers",
    image: "/products/men-chino-trousers.jpg",
  },
  // ...add the rest of your men's products here
];

export default function MenPage() {
  const [filters, setFilters] = useState({
    season: [],
    category: [],
    size: [],
    color: [],
    maxPrice: 15000,
  });
  const [sortBy, setSortBy] = useState("latest");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let result = [...ALL_PRODUCTS];

    if (filters.season?.length) {
      result = result.filter((p) => filters.season.includes(p.season));
    }
    if (filters.category?.length) {
      result = result.filter((p) => filters.category.includes(p.category));
    }
    if (filters.maxPrice) {
      result = result.filter((p) => p.rawPrice <= filters.maxPrice);
    }

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.rawPrice - b.rawPrice);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.rawPrice - a.rawPrice);
    }

    return result;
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
        <Breadcrumb label="Men" />

        <h1 className="font-serif text-4xl sm:text-5xl text-dark-text mb-2">
          Men's Collection
        </h1>
        <p className="text-mid-text text-sm mb-8">
          Summer & Winter — New Season Arrivals
        </p>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-64 shrink-0">
            <CategorySidebar filters={filters} setFilters={setFilters} />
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