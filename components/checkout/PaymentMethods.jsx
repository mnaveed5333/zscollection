import { FiUpload, FiCheckCircle } from "react-icons/fi";

export default function PaymentMethods({ method, setMethod, screenshot, setScreenshot }) {
  const paymentOptions = [
    { id: "cod", label: "Cash on Delivery (COD)", desc: "Pay seamlessly with cash at your doorstep.", icon: "🚚" },
    { id: "bank", label: "Direct Bank Transfer", desc: "Transfer direct to bank details and upload receipt snapshot.", icon: "🏦" },
  ];

  return (
    <div className="relative bg-white border border-light-bg rounded-none shadow-2xs overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold" />
      <div className="p-6 sm:p-8">
        <h2 className="font-serif text-xl text-dark-text mb-5 font-normal tracking-wide">Payment Method</h2>
        
        <div className="space-y-3">
          {paymentOptions.map((opt) => {
            const isSelected = method === opt.id;
            return (
              <div key={opt.id} className="block">
                <div
                  onClick={() => setMethod(opt.id)}
                  className={`flex items-start gap-4 p-4 border cursor-pointer transition-all duration-300 rounded-none ${
                    isSelected ? "border-gold bg-gold/5" : "border-light-bg hover:border-gold/40"
                  }`}
                >
                  {/* Selector Radio Box */}
                  <div className={`w-4 h-4 rounded-none border-2 mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                    isSelected ? "border-gold" : "border-light-bg"
                  }`}>
                    {isSelected && <div className="w-2 h-2 bg-gold" />}
                  </div>

                  <span className="text-xl select-none">{opt.icon}</span>
                  
                  <div className="flex-1">
                    <p className="font-sans text-[13px] font-semibold text-dark-text tracking-wide">{opt.label}</p>
                    <p className="font-sans text-[11px] text-mid-text/90 mt-0.5 leading-relaxed">{opt.desc}</p>
                  </div>

                  {/* Contextual Upload Trigger */}
                  {opt.id === "bank" && isSelected && (
                    <label className="flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-widest text-gold border border-gold/40 px-3 py-2 cursor-pointer hover:bg-gold hover:text-white hover:border-gold transition-all duration-300 self-center">
                      <FiUpload className="w-3.5 h-3.5" />
                      Upload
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

        {screenshot && method === "bank" && (
          <div className="flex items-center gap-2 text-[11px] text-green-600 font-semibold mt-3 bg-green-50/50 p-2.5 border border-green-100">
            <FiCheckCircle className="w-4 h-4 shrink-0" />
            <span>Receipt uploaded: {screenshot.name}</span>
          </div>
        )}
      </div>
    </div>
  );
}