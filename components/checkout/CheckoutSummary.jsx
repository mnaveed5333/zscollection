import { FiLock, FiTruck, FiRefreshCw, FiShield, FiUpload, FiCheckCircle } from "react-icons/fi";

export default function CheckoutSummary({ 
  cart, 
  total, 
  paymentMethod, 
  setPaymentMethod, 
  screenshot, 
  setScreenshot, 
  onPlaceOrder 
}) {
  
  const paymentOptions = [
    { id: "cod", label: "Cash on Delivery (COD)", icon: "🚚" },
    { id: "bank", label: "Bank Transfer", icon: "🏦" },
  ];

  return (
    <div className="relative bg-white border border-light-bg rounded-none shadow-2xs overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold" />
      <div className="p-6 sm:p-8">
        <h2 className="font-serif text-2xl text-dark-text mb-6 font-normal tracking-wide">Order Summary</h2>

        {/* Product Items List */}
        <div className="space-y-4 max-h-[240px] overflow-y-auto pr-1 mb-6 divide-y divide-light-bg/60">
          {cart.map((item) => {
            const itemPrice = typeof item.price === "string" 
              ? parseInt(item.price.replace(/[^0-9]/g, "")) 
              : item.price || 0;

            return (
              <div key={item.key} className="flex gap-4 pt-4 first:pt-0 items-center">
                <div className="relative w-12 h-16 shrink-0 overflow-hidden border border-light-bg bg-white rounded-none">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-dark-text text-white text-[9px] flex items-center justify-center font-bold shadow-xs">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-sans text-[12px] font-bold text-dark-text truncate tracking-wide">{item.title}</p>
                  <p className="font-sans text-[10px] text-mid-text/80 mt-0.5 font-medium">
                    {[item.color, item.size, item.season].filter(Boolean).join(" | ")}
                  </p>
                </div>
                <p className="font-sans text-[12px] font-bold text-dark-text shrink-0">
                  PKR {(itemPrice * item.quantity).toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>

        {/* Pricing Segment */}
        <div className="flex justify-between items-center border-t border-light-bg pt-4 mb-6">
          <span className="font-serif text-base text-dark-text tracking-wide">Total Amount</span>
          <span className="font-sans text-xl font-bold text-dark-text tracking-tight">
            PKR {total.toLocaleString()}
          </span>
        </div>

        {/* Integrated Payment Methods Block */}
        <div className="border-t border-light-bg pt-5 mb-6">
          <h3 className="font-serif text-[15px] text-dark-text mb-3 tracking-wide">Select Payment Method</h3>
          <div className="space-y-2">
            {paymentOptions.map((opt) => {
              const isSelected = paymentMethod === opt.id;
              return (
                <div key={opt.id} className="block">
                  <div
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`flex items-center gap-3 p-3 border cursor-pointer transition-all duration-200 rounded-none ${
                      isSelected ? "border-gold bg-gold/5" : "border-light-bg hover:border-gold/40"
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? "border-gold" : "border-light-bg"
                    }`}>
                      {isSelected && <div className="w-1.5 h-1.5 bg-gold" />}
                    </div>
                    <span className="text-base select-none">{opt.icon}</span>
                    <span className="font-sans text-[12px] font-semibold text-dark-text flex-1">{opt.label}</span>

                    {/* Compact Direct Attachment Button inside item row */}
                    {opt.id === "bank" && isSelected && (
                      <label className="flex items-center gap-1.5 font-sans text-[9px] font-bold uppercase tracking-wider text-gold border border-gold/40 px-2 py-1.5 cursor-pointer hover:bg-gold hover:text-white transition-all duration-200">
                        <FiUpload className="w-3" />
                        File
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => setScreenshot(e.target.files?.[0] || null)} 
                        />
                      </label>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Conditional receipt upload note */}
          {screenshot && paymentMethod === "bank" && (
            <div className="flex items-center gap-1.5 text-[10px] text-green-600 font-medium mt-2 bg-green-50/50 p-2 border border-green-100">
              <FiCheckCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Uploaded: {screenshot.name}</span>
            </div>
          )}
        </div>

        {/* Main Action Call */}
        <div className="space-y-4">
          <button
            onClick={onPlaceOrder}
            className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-white font-sans text-xs font-semibold uppercase tracking-[0.2em] py-4 rounded-none transition-all duration-300 shadow-xs cursor-pointer group"
          >
            <FiLock className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
            Place Order
          </button>
          <p className="font-sans text-[11px] text-mid-text/70 text-center leading-relaxed">
            Your data is strictly utilized to securely clear transactions.
          </p>
        </div>

        {/* Security / Values Header */}
        <div className="grid grid-cols-3 gap-2 pt-5 mt-6 border-t border-light-bg/60">
          {[
            { icon: <FiTruck className="w-3.5 h-3.5" />, label: "Fast Delivery", sub: "Pakistan" },
            { icon: <FiRefreshCw className="w-3.5 h-3.5" />, label: "7-Day Return", sub: "Easy Policy" },
            { icon: <FiShield className="w-3.5 h-3.5" />, label: "100% Genuine", sub: "Premium" },
          ].map(({ icon, label, sub }) => (
            <div key={label} className="text-center">
              <div className="text-gold flex justify-center mb-0.5">{icon}</div>
              <p className="font-sans text-[9px] font-bold text-dark-text uppercase tracking-tight">{label}</p>
              <p className="font-sans text-[8px] text-mid-text/70">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}