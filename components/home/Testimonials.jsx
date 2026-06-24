"use client";
import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const reviews = [
    { name: "Ahmad Reza", city: "Lahore", comment: "Excellent quality and perfect fit. ZS Collection never disappoints!", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120" },
    { name: "Sana Khan", city: "Karachi", comment: "Beautiful designs and great fabric. Highly recommended!", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120" },
    { name: "Usman Ali", city: "Islamabad", comment: "Fast delivery and amazing packaging. Loved the experience!", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120" },
  ];

  return (
    <section className="w-full py-20 bg-cream">
      <div className="max-w-[1440px] mx-auto px-8 sm:px-12 lg:px-16 xl:px-20">
        <SectionHeader eyebrow="Customer Reviews" heading="What Our Customers Say" align="center" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((rev, index) => (
            <div key={index} className="relative flex flex-col items-center px-8 pt-10 pb-8 bg-white border border-[#e8e2d9] transition-shadow duration-300 hover:shadow-md font-sans">
              <div className="absolute top-0 left-8 right-8 h-[2px] bg-gold" />
              <span className="absolute top-4 right-6 text-6xl leading-none select-none pointer-events-none font-serif text-[#f0ebe3]">"</span>
              <div className="w-16 h-16 overflow-hidden mb-4 flex-shrink-0 border-2 border-gold p-[2px]">
                <img src={rev.image} alt={rev.name} className="w-full h-full object-cover" />
              </div>
              <div className="text-sm tracking-widest mb-4 text-gold">★★★★★</div>
              <p className="font-sans text-[13px] font-light italic leading-relaxed text-center flex-grow mb-6 text-mid-text">"{rev.comment}"</p>
              <div className="w-6 h-px mb-4 bg-gold" />
              <div className="text-center">
                <h4 className="font-sans text-[13px] font-semibold tracking-wide text-dark-text">{rev.name}</h4>
                <p className="font-sans text-[10px] uppercase tracking-[0.22em] mt-1 font-light text-gold">{rev.city}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-2 mt-10 md:hidden">
          {reviews.map((_, i) => (
            <button key={i} onClick={() => setActiveIdx(i)} className={`h-[5px] transition-all duration-300 ${activeIdx === i ? "w-7 bg-gold" : "w-[5px] bg-[#d6cfc5]"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}