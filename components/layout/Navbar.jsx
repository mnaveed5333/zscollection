"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { FiSearch, FiHeart, FiUser, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();
    const { wishlist } = useWishlist();
    const { cartCount } = useCart();

    useEffect(() => {
        setMounted(true);
    }, []);

    const navLinks = [
        { path: "/", label: "Home" },
        { path: "/men", label: "Men" },
        { path: "/women", label: "Women" },
        { path: "/sale", label: "Sale" },
        { path: "/about", label: "About" },
    ];

    const icons = [
        { icon: FiSearch, label: "Search", path: "/search" },
        { icon: FiHeart, label: "Wishlist", path: "/wishlist", count: wishlist.length },
        { icon: FiUser, label: "Profile", path: "/profile" },
        { icon: FiShoppingBag, label: "Cart", path: "/cart", count: cartCount },
    ];

    return (
        <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-[#1a1a1a]/[0.06]">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="flex items-center justify-between h-16 lg:h-20">

                    <Link href="/" className="flex items-center space-x-1.5 lg:space-x-2 group">
                        <span className="font-serif font-bold text-[22px] lg:text-[30px] text-dark-text leading-none tracking-tight">
                            ZS
                        </span>
                        <span className="font-sans text-[9px] lg:text-[11px] font-semibold text-gold tracking-[0.2em] uppercase self-center translate-y-[1px]">
                            Collection
                        </span>
                    </Link>

                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map(({ path, label }) => {
                            const isActive = mounted && pathname === path;
                            return (
                                <Link
                                    key={path}
                                    href={path}
                                    className={`px-3.5 py-1.5 font-sans text-[13px] font-bold uppercase tracking-[0.04em] rounded-[3px] border transition-colors duration-200 ${
                                        isActive
                                            ? "text-dark-text border-gold bg-gold/[0.08]"
                                            : "text-dark-text/90 border-transparent hover:border-gold/50 hover:bg-gold/[0.04]"
                                    }`}
                                >
                                    {label}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-5">

                        {/* Mobile icons */}
                        <div className="flex items-center space-x-1.5 sm:space-x-2 mr-1 lg:hidden">
                            {icons.map(({ icon: Icon, label, path, count }) => {
                                const isActive = mounted && pathname === path;
                                return (
                                    <Link
                                        key={label}
                                        href={path}
                                        aria-label={label}
                                        className={`relative p-1.5 rounded-[3px] border transition-colors duration-200 ${
                                            isActive
                                                ? "border-gold bg-gold/[0.08] text-dark-text"
                                                : "border-transparent text-mid-text hover:border-gold/50 hover:text-gold"
                                        }`}
                                    >
                                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                                        {mounted && count > 0 && (
                                            <span className="absolute -top-1 -right-1 bg-gold text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                                                {count > 99 ? "99+" : count}
                                            </span>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Desktop icons */}
                        <div className="hidden lg:flex items-center space-x-2">
                            {icons.map(({ icon: Icon, label, path, count }) => {
                                const isActive = mounted && pathname === path;
                                return (
                                    <Link
                                        key={label}
                                        href={path}
                                        aria-label={label}
                                        className={`relative p-2 rounded-[3px] border transition-colors duration-200 ${
                                            isActive
                                                ? "border-gold bg-gold/[0.08] text-dark-text"
                                                : "border-transparent text-mid-text hover:border-gold/50 hover:text-gold"
                                        }`}
                                    >
                                        <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                                        {mounted && count > 0 && (
                                            <span className="absolute -top-1 -right-1 bg-gold text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                                                {count > 99 ? "99+" : count}
                                            </span>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle Menu"
                            className="lg:hidden p-2 -mr-1 rounded-md text-dark-text hover:text-gold transition-colors duration-200"
                        >
                            {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {isOpen && (
                    <div className="absolute left-0 right-0 top-16 lg:hidden bg-cream border-b border-[#1a1a1a]/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.06)] z-50">
                        <div className="px-4 pt-3 pb-5 space-y-0.5">
                            {navLinks.map(({ path, label }) => {
                                const isActive = mounted && pathname === path;
                                return (
                                    <Link
                                        key={path}
                                        href={path}
                                        className={`block px-3 py-2.5 font-sans text-[14px] font-bold uppercase tracking-[0.04em] rounded-[3px] border transition-colors duration-200 ${
                                            isActive
                                                ? "text-dark-text border-gold bg-gold/[0.08]"
                                                : "text-dark-text/90 border-transparent hover:border-gold/50 hover:bg-gold/[0.04]"
                                        }`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {label}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}