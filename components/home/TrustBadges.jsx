import { FiAward, FiTruck, FiCornerUpLeft, FiShield } from "react-icons/fi";
import SectionHeader from "@/components/SectionHeader";

export default function TrustBadges() {
  const badges = [
    { icon: FiAward, title: "Premium Quality", desc: "Finest fabrics with perfect craftsmanship." },
    { icon: FiTruck, title: "Free Delivery", desc: "Free shipping across Pakistan on orders above PKR 5,000." },
    { icon: FiCornerUpLeft, title: "Easy Returns", desc: "Hassle free returns within 7 days." },
    { icon: FiShield, title: "Secure Payment", desc: "100% secure payment methods." },
  ];

  return (
    <section className="max-w-[1440px] mx-auto px-8 sm:px-12 lg:px-16 xl:px-20 py-10 my-4">
      <div className="relative bg-cream border border-[#e8e2d9] py-8 px-6 md:px-10 lg:px-12 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:gap-x-8 items-center divide-y sm:divide-y-0 lg:divide-x divide-[#e8e2d9]">
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div key={idx} className={`flex items-center gap-4 ${idx > 0 ? "pt-6 sm:pt-0 lg:pl-8" : ""}`}>
                <div className="shrink-0 text-gold"><Icon className="w-7 h-7 stroke-[1.25]" /></div>
                <div>
                  <h4 className="font-sans text-[12px] font-semibold text-dark-text mb-1 tracking-wide uppercase">{badge.title}</h4>
                  <p className="font-sans text-[11px] text-mid-text font-light leading-relaxed max-w-[200px]">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}