"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";

export default function Hero() {
  // Define your images for desktop and mobile (4 items total)
  const desktopImages = [
    "/hero-boy-d.webp",
    "/hero-girl-d.webp",
    "/hero-boy-d1.webp",
    "/hero-girl-d1.webp",
  ];

  const mobileImages = [
    "/hero-boy-m.webp",
    "/hero-girl-m.webp",
    "/hero-boy-m1.webp",
    "/hero-girl-m1.webp",
  ];

  // Fixed hero copy — stays the same across every rotating slide.
  const heroText = {
    eyebrow: "New Season, Every Season",
    heading: "Crafted Fabric. Considered Fit.",
    subheading:
      "Premium menswear and womenswear, tailored for Pakistan's seasons — from breathable summer lawn to winter-ready wool.",
    ctaLabel: "Shop New Arrivals",
    ctaHref: "/new-arrivals",
  };

  const SLIDE_DURATION = 10000; // 10 seconds per slide
  const slideCount = desktopImages.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  // Auto-rotation is always running now (no pause-on-hover).
  const isPaused = false;
  // Tracks fill progress (0 to 1) of the active bar; driven by rAF, not CSS animation,
  // so it's never silently dropped by the browser on remount.
  const [fillProgress, setFillProgress] = useState(0);

  const rafRef = useRef(null);
  const startTimeRef = useRef(null);
  const pausedElapsedRef = useRef(0);

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
    setFillProgress(0);
    pausedElapsedRef.current = 0;
    startTimeRef.current = null;
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === slideCount - 1 ? 0 : prev + 1));
    setFillProgress(0);
    pausedElapsedRef.current = 0;
    startTimeRef.current = null;
  }, [slideCount]);

  // Drives the progress bar fill every frame and advances the slide at 100%.
  useEffect(() => {
    if (isPaused) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const tick = (now) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = now - pausedElapsedRef.current;
      }
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(elapsed / SLIDE_DURATION, 1);
      setFillProgress(progress);

      if (progress >= 1) {
        goToNext();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      // Remember how far we got, so resuming from pause continues instead of restarting.
      if (startTimeRef.current !== null) {
        pausedElapsedRef.current = performance.now() - startTimeRef.current;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused, currentIndex]);

  return (
    <section className="relative w-full bg-[#FCFAFB] overflow-hidden group">
      {/* --- DESKTOP IMAGES (Visible on lg screens and up) --- */}
      <div className="hidden lg:block relative w-full overflow-hidden">
        {/* Spacer to give the container correct height, based on first image */}
        <div className="invisible">
          <Image
            src={desktopImages[0]}
            alt=""
            width={0}
            height={0}
            className="w-full h-auto object-contain"
            sizes="100vw"
          />
        </div>

        {desktopImages.map((src, index) => (
          <div
            key={`desktop-${index}`}
            className="absolute top-0 left-0 w-full h-full transition-transform duration-1000 ease-in-out"
            style={{
              transform: `translateX(${(index - currentIndex) * 100}%)`,
            }}
          >
            <Image
              src={src}
              alt={`ZS Collection Desktop Background ${index + 1}`}
              fill
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              className="object-contain"
              sizes="(max-width: 1024px) 0px, 100vw"
            />
          </div>
        ))}

        {/* Scrim so left-side text stays readable over any rotating image */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FCFAFB] from-[8%] via-[#FCFAFB]/60 via-[38%] to-transparent w-[58%]" />

        {/* --- DESKTOP TEXT (overlaid, left side, vertically centered) --- */}
        <div className="absolute inset-y-0 left-0 z-10 flex items-center w-[52%] pl-[6%] pr-6">
          <div className="max-w-[520px]">
            <p className="text-[14px] font-semibold tracking-[0.22em] uppercase text-[#9A6B2F]">
              {heroText.eyebrow}
            </p>
            <h1 className="mt-5 text-[64px] leading-[1.05] font-serif font-medium text-[#1A1410]">
              {heroText.heading}
            </h1>
            <p className="mt-6 text-[19px] leading-relaxed text-black max-w-[440px]">
              {heroText.subheading}
            </p>
            <a
              href={heroText.ctaHref}
              className="mt-9 inline-block bg-[#B8860B] text-white text-[15px] font-bold tracking-wide px-9 py-4 rounded-full hover:bg-black  transition-colors"
            >
              {heroText.ctaLabel}
            </a>
          </div>
        </div>
      </div>

      {/* --- MOBILE IMAGES (Visible on screens smaller than lg) --- */}
      <div className="lg:hidden relative w-full overflow-hidden">
        {/* Spacer to give the container correct height, based on first image */}
        <div className="invisible">
          <Image
            src={mobileImages[0]}
            alt=""
            width={0}
            height={0}
            className="w-full h-auto object-contain"
            sizes="100vw"
          />
        </div>

        {mobileImages.map((src, index) => (
          <div
            key={`mobile-${index}`}
            className="absolute top-0 left-0 w-full h-full transition-transform duration-1000 ease-in-out"
            style={{
              transform: `translateX(${(index - currentIndex) * 100}%)`,
            }}
          >
            <Image
              src={src}
              alt={`ZS Collection Mobile Background ${index + 1}`}
              fill
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              className="object-contain"
              sizes="(min-width: 1024px) 0px, 100vw"
            />
          </div>
        ))}

        {/* Scrim so top-of-image text stays readable over any rotating image */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FCFAFB] from-[6%] via-[#FCFAFB]/60 via-[34%] to-transparent h-[46%]" />

        {/* --- MOBILE TEXT (overlaid, top of image, same shade treatment as desktop) --- */}
        <div className="absolute top-0 inset-x-0 z-10 px-6 pt-8 text-center">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9A6B2F]">
            {heroText.eyebrow}
          </p>
          <h1 className="mt-3 text-[34px] leading-[1.1] font-serif font-medium text-[#1A1410]">
            {heroText.heading}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#5C5450] max-w-[420px] mx-auto">
            {heroText.subheading}
          </p>
          <a
            href={heroText.ctaHref}
            className="mt-5 inline-block bg-[#1A1410] text-white text-[13px] font-medium tracking-wide px-7 py-3 rounded-full"
          >
            {heroText.ctaLabel}
          </a>
        </div>
      </div>

      {/* --- PROGRESS BAR INDICATORS --- */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-black/10 backdrop-blur-[2px] px-3 py-2 rounded-full">
        {desktopImages.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => goToSlide(index)}
            className="relative h-1.5 w-10 rounded-full bg-white/40 overflow-hidden cursor-pointer"
          >
            {/* Filled state for already-viewed slides */}
            {index < currentIndex && (
              <span className="absolute inset-0 bg-white rounded-full" />
            )}

            {/* Animated fill for the current slide */}
            {index === currentIndex && (
              <span
                className="absolute inset-0 bg-white rounded-full origin-left"
                style={{
                  transform: `scaleX(${fillProgress})`,
                  transition: isPaused ? "none" : undefined,
                }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}