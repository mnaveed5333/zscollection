"use client";

import { useState, useEffect } from "react";
import { FiChevronUp, FiChevronDown, FiFilter, FiX } from "react-icons/fi";

const GENDERS = ["Men", "Women"];
const TAGS = ["Best Sellers", "New Arrival"];
const SEASONS = ["Summer", "Winter"];
const CATEGORIES = ["Shalwar Kameez", "Kurta", "Waistcoat", "Trousers", "Coats", "Kurta Pajama"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const PRICE_PRESETS = [
  { label: "All Prices", min: 0, max: 15000 },
  { label: "PKR 500 – 2,000", min: 500, max: 2000 },
  { label: "PKR 2,000 – 5,000", min: 2000, max: 5000 },
  { label: "PKR 5,000 – 10,000", min: 5000, max: 10000 },
  { label: "PKR 10,000 – 15,000", min: 10000, max: 15000 },
];

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-dark-text/10 pb-5 mb-5">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full mb-3 cursor-pointer"
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-dark-text">
          {title}
        </span>
        <FiChevronUp
          className={`w-4 h-4 text-mid-text transition-transform duration-200 ${
            open ? "" : "rotate-180"
          }`}
        />
      </button>
      {open && children}
    </div>
  );
}

function PriceRangeFilter({ filters, setFilters }) {
  const [presetOpen, setPresetOpen] = useState(false);
  const minPrice = filters.minPrice ?? 0;
  const maxPrice = filters.maxPrice ?? 15000;

  const applyPreset = (preset) => {
    setFilters((prev) => ({ ...prev, minPrice: preset.min, maxPrice: preset.max }));
    setPresetOpen(false);
  };

  const handleMinChange = (e) => {
    const value = Math.max(0, Number(e.target.value) || 0);
    setFilters((prev) => ({ ...prev, minPrice: Math.min(value, prev.maxPrice ?? 15000) }));
  };

  const handleMaxChange = (e) => {
    const value = Number(e.target.value) || 0;
    setFilters((prev) => ({ ...prev, maxPrice: Math.max(value, prev.minPrice ?? 0) }));
  };

  const activePreset = PRICE_PRESETS.find(
    (p) => p.min === minPrice && p.max === maxPrice
  );

  return (
    <>
      <div className="relative mb-4">
        <button
          onClick={() => setPresetOpen(!presetOpen)}
          className="flex items-center justify-between w-full text-sm border border-dark-text/15 rounded-sm px-3 py-2.5 cursor-pointer hover:border-dark-text/30 transition-colors"
        >
          <span className="text-dark-text font-medium">
            {activePreset ? activePreset.label : "Custom Range"}
          </span>
          <FiChevronDown
            className={`w-4 h-4 text-mid-text transition-transform duration-200 ${
              presetOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {presetOpen && (
          <div className="absolute left-0 right-0 mt-1 bg-white border border-dark-text/10 rounded-sm shadow-lg z-20 overflow-hidden">
            {PRICE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => applyPreset(preset)}
                className={`block w-full text-left text-sm px-3 py-2.5 cursor-pointer transition-colors ${
                  activePreset?.label === preset.label
                    ? "bg-light-bg text-gold font-medium"
                    : "text-mid-text hover:bg-light-bg hover:text-dark-text"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1">
          <label className="text-[10px] uppercase tracking-wide text-mid-text mb-1 block">
            Min
          </label>
          <input
            type="number"
            min={0}
            max={15000}
            value={minPrice}
            onChange={handleMinChange}
            className="w-full text-sm border border-dark-text/15 rounded-sm px-2.5 py-2 focus:outline-none focus:border-gold transition-colors"
          />
        </div>
        <span className="text-mid-text mt-5">–</span>
        <div className="flex-1">
          <label className="text-[10px] uppercase tracking-wide text-mid-text mb-1 block">
            Max
          </label>
          <input
            type="number"
            min={0}
            max={15000}
            value={maxPrice}
            onChange={handleMaxChange}
            className="w-full text-sm border border-dark-text/15 rounded-sm px-2.5 py-2 focus:outline-none focus:border-gold transition-colors"
          />
        </div>
      </div>

      <p className="text-xs text-mid-text mt-2.5">
        PKR {minPrice.toLocaleString()} – PKR {maxPrice.toLocaleString()}
      </p>
    </>
  );
}

// The actual filter content — shared between desktop inline view and mobile drawer
function FilterContent({ filters, setFilters, showGender }) {
  const toggleArrayValue = (key, value) => {
    setFilters((prev) => {
      const current = prev[key] || [];
      const exists = current.includes(value);
      return {
        ...prev,
        [key]: exists ? current.filter((v) => v !== value) : [...current, value],
      };
    });
  };

  const clearAll = () => {
    setFilters({
      gender: [],
      tags: [],
      season: [],
      category: [],
      size: [],
      minPrice: 0,
      maxPrice: 15000,
    });
  };

  return (
    <div className="w-full">
      {showGender && (
        <FilterSection title="Gender">
          <div className="flex flex-col gap-2.5">
            {GENDERS.map((gender) => (
              <label
                key={gender}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filters.gender?.includes(gender) || false}
                  onChange={() => toggleArrayValue("gender", gender)}
                  className="w-4 h-4 accent-gold cursor-pointer"
                />
                <span className="text-sm text-mid-text group-hover:text-dark-text transition-colors">
                  {gender}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>
      )}

      <FilterSection title="Tags">
        <div className="flex flex-col gap-2.5">
          {TAGS.map((tag) => (
            <label
              key={tag}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.tags?.includes(tag) || false}
                onChange={() => toggleArrayValue("tags", tag)}
                className="w-4 h-4 accent-gold cursor-pointer"
              />
              <span className="text-sm text-mid-text group-hover:text-dark-text transition-colors">
                {tag}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Season">
        <div className="flex flex-col gap-2.5">
          {SEASONS.map((season) => (
            <label
              key={season}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.season?.includes(season) || false}
                onChange={() => toggleArrayValue("season", season)}
                className="w-4 h-4 accent-gold cursor-pointer"
              />
              <span className="text-sm text-mid-text group-hover:text-dark-text transition-colors">
                {season}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Category">
        <div className="flex flex-col gap-2.5">
          {CATEGORIES.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.category?.includes(cat) || false}
                onChange={() => toggleArrayValue("category", cat)}
                className="w-4 h-4 accent-gold cursor-pointer"
              />
              <span className="text-sm text-mid-text group-hover:text-dark-text transition-colors">
                {cat}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="grid grid-cols-3 gap-2">
          {SIZES.map((size) => {
            const active = filters.size?.includes(size);
            return (
              <button
                key={size}
                onClick={() => toggleArrayValue("size", size)}
                className={`text-xs font-medium py-2 border rounded-sm transition-colors cursor-pointer ${
                  active
                    ? "bg-dark-text text-white border-dark-text"
                    : "border-dark-text/20 text-mid-text hover:border-dark-text"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Price Range">
        <PriceRangeFilter filters={filters} setFilters={setFilters} />
      </FilterSection>

      <button
        onClick={clearAll}
        className="w-full text-center text-xs font-semibold uppercase tracking-widest text-gold border border-gold rounded-sm py-2.5 cursor-pointer hover:bg-gold hover:text-white transition-colors"
      >
        Clear All
      </button>
    </div>
  );
}

export default function CategorySidebar({ filters, setFilters, showGender = false }) {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile filter trigger — hidden on desktop */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden flex items-center gap-2 text-sm font-medium text-dark-text border border-dark-text/15 rounded-sm px-4 py-2.5 mb-6 cursor-pointer hover:border-dark-text/30 transition-colors"
      >
        <FiFilter className="w-4 h-4" />
        Filters
      </button>

      {/* Desktop sidebar — always visible inline */}
      <aside className="hidden lg:block w-64 shrink-0">
        <FilterContent filters={filters} setFilters={setFilters} showGender={showGender} />
      </aside>

      {/* Mobile backdrop overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
        />
      )}

      {/* Mobile slide-in drawer from left, ~half screen width */}
      <div
        className={`lg:hidden fixed top-0 left-0 h-full w-1/2 min-w-[260px] max-w-[320px] bg-cream z-50 shadow-xl transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-dark-text/10 shrink-0">
          <span className="text-xs font-semibold uppercase tracking-widest text-dark-text">
            Filters
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 text-mid-text hover:text-dark-text cursor-pointer"
            aria-label="Close filters"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <FilterContent filters={filters} setFilters={setFilters} showGender={showGender} />
        </div>

        <div className="shrink-0 bg-cream border-t border-dark-text/10 px-4 py-4">
          <button
            onClick={() => setIsOpen(false)}
            className="w-full text-center text-sm font-semibold uppercase tracking-widest text-white bg-gold rounded-sm py-3 cursor-pointer hover:bg-gold-light transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
}