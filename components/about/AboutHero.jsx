export default function AboutHero() {
  return (
    <section className="relative h-[420px] sm:h-[480px] w-full overflow-hidden">
      <img
        src="/about/hero.jpg"
        alt="Our Story"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
        <h1 className="font-serif italic text-5xl sm:text-6xl text-white mb-4">
          Our Story
        </h1>
        <p className="text-white/90 text-base sm:text-lg">
          Crafted with passion. Worn with pride.
        </p>
      </div>
    </section>
  );
}