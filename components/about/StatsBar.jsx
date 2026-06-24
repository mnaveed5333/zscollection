const stats = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" strokeLinecap="round" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M15.5 14.2c2.6.3 4.5 2.6 4.5 5.8" strokeLinecap="round" />
      </svg>
    ),
    value: "5000+",
    label: "Happy Customers",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M21 8l-9-5-9 5 9 5 9-5z" strokeLinejoin="round" />
        <path d="M3 8v8l9 5 9-5V8" strokeLinejoin="round" />
        <path d="M12 13v8" />
      </svg>
    ),
    value: "200+",
    label: "Products",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M12 3a2 2 0 1 1 2 2" strokeLinecap="round" />
        <path d="M12 5l9 6-2 2H5l-2-2 9-6z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    value: "4",
    label: "Seasons",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <circle cx="12" cy="8" r="5" />
        <path d="M8.5 12.5L7 21l5-3 5 3-1.5-8.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    value: "2",
    label: "Years of Excellence",
  },
];

export default function StatsBar() {
  return (
    <section className="bg-dark-text">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-2">
            <div className="text-gold">{s.icon}</div>
            <span className="text-3xl font-bold text-white">{s.value}</span>
            <span className="text-[13px] text-white/70 uppercase tracking-wide">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}