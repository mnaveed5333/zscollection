export default function SectionHeader({ eyebrow, heading, align = "center" }) {
  const alignClass = {
    center: "text-center items-center",
    left: "text-left items-start",
    right: "text-right items-end",
  }[align];

  return (
    <div className={`flex flex-col mb-12 ${alignClass}`}>
      <span className="font-sans text-[10px] uppercase tracking-[0.28em] font-semibold text-gold block mb-3">
        {eyebrow}
      </span>
      <h2 className="font-serif text-3xl sm:text-4xl font-light uppercase tracking-[0.1em] text-dark-text">
        {heading}
      </h2>
      <div className={`mt-5 flex items-center gap-3 ${alignClass}`}>
        <div className="h-px w-8 bg-gold" />
        <div className="w-1 h-1 rounded-full bg-gold" />
        <div className="h-px w-8 bg-gold" />
      </div>
    </div>
  );
}