import { FiShoppingBag, FiHeart, FiCreditCard, FiChevronRight } from "react-icons/fi";

export default function StatsGrid() {
  const stats = [
    { label: "Total Orders", value: "18", icon: <FiShoppingBag className="w-5 h-5" /> },
    { label: "Wishlist Items", value: "24", icon: <FiHeart className="w-5 h-5" /> },
    { label: "Total Spent", value: "PKR 78,450", icon: <FiCreditCard className="w-5 h-5" /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, idx) => (
        <div 
          key={idx} 
          className="bg-white border border-light-bg p-6 flex items-center justify-between shadow-2xs hover:border-gold/30 cursor-pointer group transition-all duration-300"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-cream text-gold flex items-center justify-center rounded-full border border-light-bg transition-colors group-hover:bg-gold/5">
              {stat.icon}
            </div>
            <div>
              <p className="text-[12px] text-mid-text uppercase tracking-wider font-medium">{stat.label}</p>
              <p className="text-xl font-serif text-dark-text font-normal mt-0.5">{stat.value}</p>
            </div>
          </div>
          <FiChevronRight className="text-mid-text/40 group-hover:text-gold group-hover:translate-x-1 transition-all" />
        </div>
      ))}
    </div>
  );
}