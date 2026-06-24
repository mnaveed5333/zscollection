"use client";

import { useState, useRef, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";

const OPTIONS = [
  { value: "latest", label: "Latest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function SortDropdown({ sortBy, setSortBy }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current = OPTIONS.find((o) => o.value === sortBy) || OPTIONS[0];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-sm text-dark-text border border-dark-text/15 rounded-sm px-4 py-2.5 cursor-pointer hover:border-dark-text/30 transition-colors"
      >
        <span className="text-mid-text">Sort by:</span>
        <span className="font-medium">{current.label}</span>
        <FiChevronDown
          className={`w-4 h-4 text-mid-text transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white border border-dark-text/10 rounded-sm shadow-lg z-20 overflow-hidden">
          {OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setSortBy(opt.value);
                setOpen(false);
              }}
              className={`block w-full text-left text-sm px-4 py-2.5 cursor-pointer transition-colors ${
                opt.value === sortBy
                  ? "bg-light-bg text-gold font-medium"
                  : "text-mid-text hover:bg-light-bg hover:text-dark-text"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}