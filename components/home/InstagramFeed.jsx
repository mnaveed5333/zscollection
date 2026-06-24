import { FiInstagram } from "react-icons/fi";
import SectionHeader from "@/components/SectionHeader";

export default function InstagramFeed() {
  const feed = [
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=400",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=400",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=400",
    "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=400",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=400",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400",
  ];

  return (
    <section className="w-full py-16 bg-cream">
      <div className="max-w-[1440px] mx-auto px-8 sm:px-12 lg:px-16 xl:px-20">
        <SectionHeader eyebrow="Our Community" heading="Follow Us On Instagram" align="center" />

        {/* Handle link */}
        <div className="text-center -mt-6 mb-10">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-mid-text hover:text-gold transition-colors duration-300">
            <FiInstagram className="w-3.5 h-3.5" />
            @zs.collection.pk
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {feed.map((imgUrl, i) => (
            <a href="https://instagram.com" target="_blank" rel="noreferrer" key={i} className="group relative aspect-square overflow-hidden bg-[#e8e2d9] block">
              <img src={imgUrl} alt={`ZS Collection Instagram post ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-1.5">
                  <FiInstagram className="text-white w-5 h-5" />
                  <span className="font-sans text-white text-[9px] uppercase tracking-[0.2em] font-medium">View</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.2em] font-medium text-dark-text border border-dark-text hover:bg-gold hover:border-gold hover:text-white px-7 py-3 transition-all duration-300">
            <FiInstagram className="w-3.5 h-3.5" />
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}