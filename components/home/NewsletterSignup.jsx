'use client'
import SectionHeader from "@/components/SectionHeader";

export default function NewsletterSignup() {
  return (
    <section className="w-full py-6 mb-6 bg-cream">
      <div className="max-w-[1440px] mx-auto px-8 sm:px-12 lg:px-16 xl:px-20">
        <div className="relative max-w-5xl mx-auto border border-[#e8e2d9] bg-white overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold" />
          <div className="px-8 sm:px-14 py-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">

            <div className="flex-1">
              <SectionHeader eyebrow="Exclusive Access" heading="Join Our Fashion Club" align="center" />
              <p className="font-sans text-[12px] text-mid-text font-light leading-relaxed max-w-sm mx-auto md:mx-0 -mt-4">
                Get exclusive offers, new arrivals and style updates straight to your inbox.
              </p>
            </div>

            <div className="w-full md:w-auto shrink-0">
              <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row items-stretch gap-0 border border-[#e8e2d9]">
                <input type="email" placeholder="Enter your email address" required className="font-sans bg-cream px-5 py-3.5 text-[12px] text-dark-text placeholder-[#aaa9a6] focus:outline-none focus:bg-white transition-colors duration-200 min-w-[260px] flex-grow border-0" />
                <button type="submit" className=" font-sans bg-gold hover:bg-gold-light text-white text-[10px] font-semibold tracking-[0.2em] uppercase px-7 py-3.5 transition-colors duration-300 shrink-0 border-l border-[#e8e2d9]">Subscribe</button>
              </form>
              <p className="font-sans text-[10px] text-[#aaa9a6] mt-2.5 text-center tracking-wide">No spam. Unsubscribe anytime.</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}