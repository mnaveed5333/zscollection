import { FiCamera, FiEdit2, FiCheckCircle } from "react-icons/fi";

export default function ProfileHeader({ user }) {
  return (
    <div className="bg-white border border-light-bg p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-6 shadow-2xs">
      <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
        
        {/* Dynamic Image/Avatar Selector block */}
        <div className="relative group w-24 h-24 rounded-full bg-cream border border-light-bg overflow-hidden shrink-0">
          <img 
            src={user.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"} 
            alt="Profile Avatar" 
            className="w-full h-full object-cover"
          />
          <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer">
            <FiCamera className="text-white w-5 h-5" />
            <input type="file" accept="image/*" className="hidden" />
          </label>
        </div>

        {/* Bio text definitions */}
        <div className="space-y-1">
          <h1 className="font-serif text-3xl text-dark-text tracking-wide font-normal">
            {user.firstName} {user.lastName}
          </h1>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[13px]">
            <span className="text-mid-text">{user.email}</span>
            <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-[11px] font-semibold px-2 py-0.5 rounded-full border border-green-200">
              <FiCheckCircle className="w-3 h-3" /> Verified
            </span>
          </div>
          <p className="text-[12px] text-mid-text/70 pt-1">
            Member since {user.memberSince}
          </p>
        </div>
      </div>

      {/* Primary profile modification triggers */}
      <button className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-dark-text hover:text-gold border border-dark-text/20 hover:border-gold px-5 py-2.5 transition-colors duration-300">
        <FiEdit2 className="w-3.5 h-3.5" />
        Edit Profile
      </button>
    </div>
  );
}