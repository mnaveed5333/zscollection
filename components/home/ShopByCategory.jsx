import Link from "next/link";

export default function ShopByCategory() {
  const categories = [
    { name: "Men Summer", image: "/men-summer.webp", path: "/men" },
    { name: "Men Winter", image: "/men-winter.webp", path: "/men" },
    { name: "Women Summer", image: "/women-summer.webp", path: "/women" },
    { name: "Women Winter", image: "/women-winter.webp", path: "/women" },
  ];

  return (
    <section className="w-full bg-white py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-8 sm:px-12 lg:px-16 xl:px-20">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-sans text-[10px] font-semibold tracking-[0.28em] uppercase text-gold block mb-3">Curated for the Season</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-text tracking-wide font-light uppercase">Shop by Category</h2>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-gold" />
            <div className="w-1 h-1 rounded-full bg-gold" />
            <div className="h-px w-8 bg-gold" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <Link href={cat.path} key={index} className="group relative block aspect-[3/4] overflow-hidden bg-light-bg border border-[#e8e2d9] hover:border-gold/40 transition-all duration-500">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-text/80 via-dark-text/20 to-transparent transition-opacity duration-500 group-hover:from-dark-text/90" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10">
                <h3 className="font-serif text-white text-xl sm:text-2xl tracking-wide font-light group-hover:text-cream transition-colors duration-300">{cat.name}</h3>
                <span className="mt-3 block h-[1px] w-0 bg-gold transition-all duration-500 ease-out group-hover:w-12" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}