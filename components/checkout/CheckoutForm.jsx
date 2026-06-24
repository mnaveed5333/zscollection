const PROVINCES = ["Punjab", "Sindh", "KPK", "Balochistan", "Gilgit-Baltistan", "AJK"];

export default function CheckoutForm({ form, onChange }) {
  const inputClass = "font-sans w-full px-4 py-3.5 text-[13px] text-dark-text placeholder-[#aaa9a6] bg-white border border-light-bg rounded-none focus:outline-none focus:border-gold focus:shadow-2xs transition-all duration-200";

  return (
    <div className="space-y-8">
      {/* Customer Info Card */}
      <div className="relative bg-white border border-light-bg rounded-none shadow-2xs overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold" />
        <div className="p-6 sm:p-8">
          <h2 className="font-serif text-xl text-dark-text mb-5 font-normal tracking-wide">Customer Information</h2>
          <input 
            name="email" 
            value={form.email} 
            onChange={onChange} 
            type="email" 
            placeholder="Email Address *" 
            className={inputClass} 
          />
        </div>
      </div>

      {/* Delivery Address Card */}
      <div className="relative bg-white border border-light-bg rounded-none shadow-2xs overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold" />
        <div className="p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-xl text-dark-text mb-2 font-normal tracking-wide">Delivery Address</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="firstName" value={form.firstName} onChange={onChange} placeholder="First Name *" className={inputClass} />
            <input name="lastName" value={form.lastName} onChange={onChange} placeholder="Last Name *" className={inputClass} />
          </div>

          {/* Pakistan Phone field integration */}
          <div className="flex rounded-none border border-light-bg focus-within:border-gold transition-colors duration-200">
            <span className="font-sans px-4 flex items-center text-[13px] font-medium text-mid-text bg-cream border-r border-light-bg shrink-0 select-none">
              +92
            </span>
            <input 
              name="phone" 
              value={form.phone} 
              onChange={onChange} 
              placeholder="Phone Number *" 
              className="font-sans flex-1 px-4 py-3.5 text-[13px] text-dark-text placeholder-[#aaa9a6] bg-white focus:outline-none" 
            />
          </div>

          <input name="street" value={form.street} onChange={onChange} placeholder="Street Address *" className={inputClass} />
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input name="city" value={form.city} onChange={onChange} placeholder="City *" className={inputClass} />
            
            <div className="relative">
              <select name="province" value={form.province} onChange={onChange} className={`${inputClass} cursor-pointer appearance-none`}>
                <option value="">Select Province</option>
                {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <input name="postal" value={form.postal} onChange={onChange} placeholder="Postal Code" className={inputClass} />
          </div>
        </div>
      </div>
    </div>
  );
}