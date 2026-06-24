import { FiTool } from "react-icons/fi";

const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M3 17l5-5 3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="6" r="2.5" />
      </svg>
    ),
    title: "Quality Craftsmanship",
    desc: "We use premium fabrics and precise stitching to ensure long-lasting quality in every piece.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 4a2 2 0 1 1 2 2" strokeLinecap="round" />
        <path d="M12 6l9 6-2 2H5l-2-2 9-6z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Seasonal Style",
    desc: "Thoughtfully designed collections for every season, keeping you ahead in style.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 7a5 5 0 0 1 9.5 5c-2.5 4.5-9.5 9-9.5 9z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Customer First",
    desc: "Your satisfaction is our priority. We're here to provide the best experience, always.",
  },
];

export default function OurValues() {
  return (
    <section className="bg-light-bg pb-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="text-[12px] font-semibold uppercase tracking-widest text-gold mb-2 block">
          Our Values
        </span>
        <h2 className="font-serif italic text-3xl sm:text-4xl text-dark-text mb-10">
          What We Stand For
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white border border-dark-text/[0.06] rounded-sm px-6 py-10 flex flex-col items-center"
            >
              <div className="text-gold mb-4">{v.icon}</div>
              <h3 className="font-serif text-xl text-dark-text mb-3">{v.title}</h3>
              <p className="text-[14px] text-mid-text leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}