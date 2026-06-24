export default function ProfileForm({ user, onChange }) {
  const inputRowClass = "w-full font-sans text-[13px] text-dark-text placeholder-mid-text/40 px-4 py-3 bg-white border border-light-bg focus:outline-none focus:border-gold transition-colors duration-200";
  const sectionTitleClass = "font-serif text-xl text-dark-text tracking-wide mb-5 font-normal";

  return (
    <div className="bg-white border border-light-bg p-6 sm:p-8 space-y-8 shadow-2xs">
      
      {/* Block 1: Identification demographics */}
      <div>
        <h2 className={sectionTitleClass}>Personal Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">First Name</label>
            <input name="firstName" value={user.firstName} onChange={onChange} className={inputRowClass} />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">Last Name</label>
            <input name="lastName" value={user.lastName} onChange={onChange} className={inputRowClass} />
          </div>
        </div>

        <div className="mt-4 space-y-1.5">
          <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">Email Address</label>
          <input name="email" value={user.email} disabled className={`${inputRowClass} bg-cream text-mid-text/60 cursor-not-allowed`} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">Phone Number</label>
            <div className="flex border border-light-bg focus-within:border-gold transition-colors">
              <span className="bg-cream border-r border-light-bg px-3.5 flex items-center text-[13px] text-mid-text font-medium select-none">+92</span>
              <input name="phone" value={user.phone} onChange={onChange} className="w-full text-[13px] px-4 py-3 focus:outline-none" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">Gender</label>
            <select name="gender" value={user.gender} onChange={onChange} className={`${inputRowClass} cursor-pointer`}>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="mt-4 space-y-1.5 sm:w-1/2 pr-2">
          <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">Date of Birth</label>
          <input type="date" name="dob" value={user.dob} onChange={onChange} className={inputRowClass} />
        </div>
      </div>

      <hr className="border-light-bg" />

      {/* Block 2: Location and shipping fallbacks */}
      <div>
        <h2 className={sectionTitleClass}>Delivery Address</h2>
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">Street Address</label>
          <input name="street" value={user.street} onChange={onChange} className={inputRowClass} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">City</label>
            <input name="city" value={user.city} onChange={onChange} className={inputRowClass} />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">Province</label>
            <select name="province" value={user.province} onChange={onChange} className={`${inputRowClass} cursor-pointer`}>
              <option value="Punjab">Punjab</option>
              <option value="Sindh">Sindh</option>
              <option value="KPK">KPK</option>
              <option value="Balochistan">Balochistan</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-mid-text uppercase tracking-wider">Postal Code</label>
            <input name="postal" value={user.postal} onChange={onChange} className={inputRowClass} />
          </div>
        </div>
      </div>

      {/* Save Action Engine execution point */}
      <div className="pt-4 flex justify-end">
        <button className="bg-gold hover:bg-gold-light text-white text-xs font-semibold uppercase tracking-wider px-8 py-3.5 shadow-2xs transition-colors duration-300 cursor-pointer">
          Save Changes
        </button>
      </div>

    </div>
  );
}