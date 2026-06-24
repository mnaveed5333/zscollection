import { useRouter } from "next/navigation";
import { FiLock } from "react-icons/fi";

export default function OrderSummary({ subtotal }) {
  const router = useRouter();

  return (
    <div className="relative bg-white border border-light-bg rounded-none shadow-xs overflow-hidden">
      {/* Editorial Luxury Header Strip */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold" />
      
      <div className="p-6 sm:p-8">
        <h2 className="font-serif text-2xl text-dark-text mb-6 font-normal tracking-wide">
          Order Summary
        </h2>

        {/* Clean Subtotal Presentation */}
        <div className="border-b border-light-bg/80 pb-5 mb-6">
          <div className="flex justify-between items-baseline">
            <span className="font-sans text-sm text-mid-text font-medium">Subtotal</span>
            <span className="font-sans text-2xl font-bold text-dark-text tracking-tight">
              PKR {subtotal.toLocaleString()}
            </span>
          </div>
          <p className="text-[11px] text-mid-text/80 mt-1 font-medium leading-relaxed">
            Shipping and discount codes will be configured during checkout step.
          </p>
        </div>

        {/* Primary Call To Action Block */}
        <button
          onClick={() => router.push("/checkout")}
          className="w-full flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-light text-white font-sans text-xs font-semibold uppercase tracking-[0.2em] py-4 rounded-none transition-all duration-300 shadow-xs cursor-pointer group"
        >
          <FiLock className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
          Proceed to Checkout
        </button>

        {/* Gateway Acceptances */}
        <div className="mt-8 pt-6 border-t border-light-bg/80">
          <p className="font-sans text-[10px] uppercase tracking-widest text-mid-text/70 text-center mb-4 font-bold">
            We Accept
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {["VISA", "MASTERCARD", "BANK TRANSFER", "COD"].map((method) => (
              <span 
                key={method} 
                className="font-sans px-3 py-1 bg-cream border border-light-bg text-[9px] text-mid-text/70 font-bold tracking-widest rounded-none select-none"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* Security Endorsement */}
        <div className="flex items-center justify-center gap-2 mt-6 text-mid-text/70">
          <FiLock className="w-3.5 h-3.5 text-gold" />
          <p className="font-sans text-[11px] font-medium tracking-wide">
            Safe & Secure Checkout Guaranteed
          </p>
        </div>
      </div>
    </div>
  );
}