'use client';

import { useState } from "react";
import Link from "next/link";
import { FiFacebook, FiInstagram, FiYoutube, FiPhone, FiMail, FiMapPin, FiChevronDown } from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";

export default function Footer() {
  // Controlled state for responsive accordion toggles on mobile
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="w-full bg-cream border-t border-light-bg pt-16 md:pt-20 pb-10 font-sans selection:bg-gold/10 selection:text-gold">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24">
        
        {/* Main Footer Links Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="flex flex-col space-y-5 border-b border-light-bg/60 pb-8 md:border-none md:pb-0">
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl md:text-4xl font-serif font-normal text-dark-text tracking-wide">ZS</span>
              <span className="text-xs font-sans font-bold text-gold tracking-widest uppercase translate-y-[-2px]">Collection</span>
            </div>
            <p className="text-sm text-mid-text font-normal leading-relaxed max-w-xs">
              Premium fashion for men and women, meticulously crafted to embrace every season with timeless elegance.
            </p>
            <div className="flex items-center space-x-5 text-mid-text pt-2">
              <a href="#" aria-label="Facebook" className="hover:text-gold hover:-translate-y-0.5 transition-all duration-300 ease-in-out"><FiFacebook className="w-5 h-5" /></a>
              <a href="#" aria-label="Instagram" className="hover:text-gold hover:-translate-y-0.5 transition-all duration-300 ease-in-out"><FiInstagram className="w-5 h-5" /></a>
              <a href="#" aria-label="TikTok" className="hover:text-gold hover:-translate-y-0.5 transition-all duration-300 ease-in-out"><FaTiktok className="w-4.5 h-4.5" /></a>
              <a href="#" aria-label="YouTube" className="hover:text-gold hover:-translate-y-0.5 transition-all duration-300 ease-in-out"><FiYoutube className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links: Shop */}
          <div className="border-b border-light-bg/60 pb-4 md:border-none md:pb-0">
            <button 
              onClick={() => toggleSection('shop')}
              className="w-full flex items-center justify-between text-left focus:outline-none md:pointer-events-none mb-0 md:mb-6"
            >
              <h4 className="text-xs font-bold font-sans uppercase tracking-widest text-dark-text py-2 md:py-0">Shop</h4>
              <FiChevronDown className={`w-4 h-4 text-mid-text transition-transform duration-300 md:hidden ${openSection === 'shop' ? 'rotate-180 text-gold' : ''}`} />
            </button>
            <ul className={`space-y-3 text-sm text-mid-text font-medium transition-all duration-300 overflow-hidden md:max-h-full md:opacity-100 ${openSection === 'shop' ? 'max-h-60 opacity-100 mt-3' : 'max-h-0 opacity-0 md:mt-0'}`}>
              <li><Link href="/men" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">Men</Link></li>
              <li><Link href="/women" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">Women</Link></li>
              <li><Link href="/summer" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">Summer Collection</Link></li>
              <li><Link href="/winter" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">Winter Collection</Link></li>
              <li><Link href="/sale" className="text-gold-light hover:text-gold transition-colors duration-200 block py-1 md:py-0 font-semibold">Sale</Link></li>
              <li><Link href="/new" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Links: Customer Care */}
          <div className="border-b border-light-bg/60 pb-4 md:border-none md:pb-0">
            <button 
              onClick={() => toggleSection('care')}
              className="w-full flex items-center justify-between text-left focus:outline-none md:pointer-events-none mb-0 md:mb-6"
            >
              <h4 className="text-xs font-bold font-sans uppercase tracking-widest text-dark-text py-2 md:py-0">Customer Care</h4>
              <FiChevronDown className={`w-4 h-4 text-mid-text transition-transform duration-300 md:hidden ${openSection === 'care' ? 'rotate-180 text-gold' : ''}`} />
            </button>
            <ul className={`space-y-3 text-sm text-mid-text font-medium transition-all duration-300 overflow-hidden md:max-h-full md:opacity-100 ${openSection === 'care' ? 'max-h-60 opacity-100 mt-3' : 'max-h-0 opacity-0 md:mt-0'}`}>
              <li><Link href="/shipping" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">Shipping & Delivery</Link></li>
              <li><Link href="/returns" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">Returns & Exchanges</Link></li>
              <li><Link href="/faqs" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">FAQs</Link></li>
              <li><Link href="/size-guide" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">Size Guide</Link></li>
              <li><Link href="/privacy" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-gold transition-colors duration-200 block py-1 md:py-0 relative subtle-underline">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Links: Contact */}
          <div className="pb-2 md:pb-0">
            <button 
              onClick={() => toggleSection('contact')}
              className="w-full flex items-center justify-between text-left focus:outline-none md:pointer-events-none mb-0 md:mb-6"
            >
              <h4 className="text-xs font-bold font-sans uppercase tracking-widest text-dark-text py-2 md:py-0">Contact Us</h4>
              <FiChevronDown className={`w-4 h-4 text-mid-text transition-transform duration-300 md:hidden ${openSection === 'contact' ? 'rotate-180 text-gold' : ''}`} />
            </button>
            <ul className={`space-y-4 text-sm text-mid-text font-medium transition-all duration-300 overflow-hidden md:max-h-full md:opacity-100 ${openSection === 'contact' ? 'max-h-60 opacity-100 mt-3' : 'max-h-0 opacity-0 md:mt-0'}`}>
              <li className="flex items-center gap-3 group cursor-pointer py-0.5">
                <FiPhone className="w-4 h-4 text-gold/70 group-hover:text-gold transition-colors duration-200 flex-shrink-0" /> 
                <span className="group-hover:text-dark-text transition-colors duration-200">+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3 group cursor-pointer py-0.5">
                <FiMail className="w-4 h-4 text-gold/70 group-hover:text-gold transition-colors duration-200 flex-shrink-0" /> 
                <span className="group-hover:text-dark-text transition-colors duration-200">hello@zscollection.pk</span>
              </li>
              <li className="flex items-start gap-3 group cursor-pointer py-0.5">
                <FiMapPin className="w-4 h-4 text-gold/70 mt-0.5 group-hover:text-gold transition-colors duration-200 flex-shrink-0" />
                <span className="group-hover:text-dark-text transition-colors duration-200 leading-relaxed">
                  23, Main Boulevard,<br />Lahore, Pakistan
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Strip */}
        <div className="border-t border-light-bg/80 pt-8 flex flex-col items-center justify-between gap-6 sm:flex-row text-center sm:text-left">
          <p className="text-xs text-mid-text/80 font-medium order-2 sm:order-1 tracking-wide">
            © 2026 ZS Collection. Crafted for distinction.
          </p>
          
          {/* Enhanced Premium Payment Badges */}
          <div className="flex flex-wrap justify-center items-center gap-2.5 order-1 sm:order-2">
            {['VISA', 'MASTERCARD', 'JAZZCASH', 'EASYPAISA'].map((gate) => (
              <span 
                key={gate} 
                className="px-3 py-1 bg-white border border-light-bg text-[9px] text-mid-text/60 rounded font-bold tracking-widest cursor-default transition-all duration-300 hover:text-gold hover:border-gold/30 hover:shadow-xs"
              >
                {gate}
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}