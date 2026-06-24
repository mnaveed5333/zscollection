export default function OurStorySection() {
  return (
    <section className="bg-light-bg">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Left: Quote */}
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-widest text-gold mb-3 block">
            Our Story
          </span>
          <blockquote className="font-serif italic text-2xl sm:text-3xl text-dark-text leading-snug">
            “We believe that clothing is more than fabric — it's a reflection
            of who you are.”
          </blockquote>
          <span className="block w-10 h-[2px] bg-gold mt-5" />
        </div>

        {/* Right: Paragraphs */}
        <div className="flex flex-col gap-4 text-[15px] text-mid-text leading-relaxed">
          <p>
            ZS Collection was born from a passion for timeless style and
            quality craftsmanship. What started as a small idea has grown
            into a brand trusted by thousands across Pakistan.
          </p>
          <p>
            We blend modern design with cultural elegance to create
            collections for every season and every story.
          </p>
          <p>
            From the fabric we choose to the details we perfect, every piece
            is made to make you feel confident, comfortable, and truly you.
          </p>
        </div>
      </div>
    </section>
  );
}