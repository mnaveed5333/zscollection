import { FiChevronRight } from "react-icons/fi";

export default function RecentOrders() {
  const orders = [
    { id: "#ZS-10245", date: "12 May 2025", items: "Lawn Suit (2), Dupatta (1)", qty: "3 items", price: "PKR 5,890", status: "Delivered", color: "text-green-700 bg-green-50 border-green-200" },
    { id: "#ZS-10212", date: "05 May 2025", items: "Men Kurta (1)", qty: "1 item", price: "PKR 2,490", status: "Processing", color: "text-blue-700 bg-blue-50 border-blue-200" },
    { id: "#ZS-10187", date: "28 Apr 2025", items: "Shawl (1)", qty: "1 item", price: "PKR 1,290", status: "Pending", color: "text-amber-700 bg-amber-50 border-amber-200" },
  ];

  return (
    <div className="bg-white border border-light-bg shadow-2xs overflow-hidden">
      <div className="p-6 border-b border-light-bg flex justify-between items-center">
        <h2 className="font-serif text-xl text-dark-text tracking-wide font-normal">Recent Orders</h2>
        <a href="#" className="inline-flex items-center gap-1 text-[12px] font-semibold text-gold tracking-wide uppercase hover:underline">
          View All Orders <FiChevronRight />
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-sans text-[13px] border-collapse">
          <thead>
            <tr className="bg-cream text-mid-text border-b border-light-bg uppercase text-[10px] tracking-wider font-semibold">
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Items</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-bg text-dark-text font-medium">
            {orders.map((order, idx) => (
              <tr key={idx} className="hover:bg-cream/40 group transition-colors cursor-pointer">
                <td className="px-6 py-4 font-semibold text-gold">{order.id}</td>
                <td className="px-6 py-4 text-mid-text/90">{order.date}</td>
                <td className="px-6 py-4 max-w-[240px] truncate">
                  <span className="block truncate">{order.items}</span>
                  <span className="block text-[11px] text-mid-text/60 font-normal mt-0.5">{order.qty}</span>
                </td>
                <td className="px-6 py-4 font-semibold">{order.price}</td>
                <td className="px-6 py-4">
                  <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded border ${order.color}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <FiChevronRight className="inline text-mid-text/30 group-hover:text-gold group-hover:translate-x-0.5 transition-all" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}