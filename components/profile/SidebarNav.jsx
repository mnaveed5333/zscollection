import { FiUser, FiPackage, FiHeart, FiMapPin, FiLock, FiBell, FiLogOut, FiChevronRight } from "react-icons/fi";

export default function SidebarNav({ activeTab, setActiveTab }) {
  const items = [
    { id: "profile", label: "My Profile", icon: <FiUser /> },
    { id: "orders", label: "My Orders", icon: <FiPackage /> },
    { id: "wishlist", label: "My Wishlist", icon: <FiHeart /> },
    { id: "addresses", label: "Delivery Addresses", icon: <FiMapPin /> },
    { id: "password", label: "Change Password", icon: <FiLock /> },
    { id: "notifications", label: "Notifications", icon: <FiBell /> },
    { id: "logout", label: "Logout", icon: <FiLogOut />, logout: true },
  ];

  return (
    <nav className="bg-white border border-light-bg shadow-2xs divide-y divide-light-bg">
      {items.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => !item.logout && setActiveTab(item.id)}
            className={`w-full flex items-center justify-between px-5 py-4 text-left text-[13px] font-medium tracking-wide transition-all duration-200 group ${
              item.logout 
                ? "text-red-600 hover:bg-red-50/50" 
                : isActive 
                  ? "text-gold bg-gold/5 border-l-2 border-gold font-semibold pl-4" 
                  : "text-mid-text hover:text-dark-text hover:bg-cream"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <span className={`text-base ${isActive ? "text-gold" : "text-mid-text/70 group-hover:text-dark-text"}`}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </div>
            {!item.logout && (
              <FiChevronRight className={`text-[11px] transition-transform group-hover:translate-x-1 ${
                isActive ? "text-gold" : "text-mid-text/30"
              }`} />
            )}
          </button>
        );
      })}
    </nav>
  );
}