"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    eyebrow: "Verified skill assessments",
    title: "Skill Assessment",
    description: "Measure what matters with trusted assessments built around real skills.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Driving licence used for identity verification",
  },
  {
    eyebrow: "Engaging and focused",
    title: "Quiz Excellence",
    description: "A clear, simple assessment experience that helps people do their best work.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Candidate completing an online skill assessment",
  },
  {
    eyebrow: "Secure testing centers",
    title: "Learning Journey",
    description: "A fair, proctored environment for candidates to demonstrate their abilities.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Secure assessment center",
  },
  {
    eyebrow: "Hiring made simpler",
    title: "Hiring Simplified",
    description: "Turn verified skills into clear insights for better hiring decisions.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Skill library and verified assessment results",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const move = useCallback((direction: number) => {
    setCurrentSlide((index) => (index + direction + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => move(1), 6000);
    return () => window.clearInterval(interval);
  }, [move, paused]);

  return (
    <section aria-label="SkillKwiz highlights" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_-40px_rgba(15,48,89,.45)]"
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
        <div className="grid min-h-[460px] items-center md:min-h-[520px] md:grid-cols-[.92fr_1.08fr]">
          <div key={currentSlide} className="relative z-10 order-2 px-7 pb-12 pt-2 motion-safe:animate-[rise-in_.55s_ease-out_both] sm:px-12 md:order-1 md:py-16 lg:px-16">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[.12em] text-blue-800">
              <span className="h-2 w-2 rounded-full bg-[#f73e5d]" />{slides[currentSlide].eyebrow}
            </p>
            <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-[#123e78] sm:text-5xl lg:text-6xl">{slides[currentSlide].title}<span className="text-[#f1bd39]">.</span></h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">{slides[currentSlide].description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/services" className="rounded-full bg-[#f73e5d] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-rose-200 transition hover:-translate-y-0.5 hover:bg-[#dd2d4c]">Explore assessments</Link>
              <Link href="/signup" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#123e78] transition hover:border-blue-700 hover:bg-blue-50">Create an account</Link>
            </div>
            <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-slate-500"><span className="text-[#123e78]">0{currentSlide + 1}</span><span className="h-px w-12 bg-slate-300"><span className="block h-px bg-[#f73e5d] transition-all duration-500" style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }} /></span><span>0{slides.length}</span><span className="ml-2 hidden text-xs font-normal tracking-wide sm:inline">VERIFIED SKILLS, SIMPLIFIED HIRING</span></div>
          </div>
          <div key={`image-${currentSlide}`} className="relative order-1 h-[240px] overflow-hidden bg-gradient-to-br from-[#f8fbff] to-[#eaf2fb] motion-safe:animate-[fade-in_.6s_ease-out_both] sm:h-[320px] md:order-2 md:h-full md:min-h-[520px]">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-300/25 blur-2xl motion-safe:animate-[glow-drift_8s_ease-in-out_infinite]" aria-hidden="true" />
            <div className="absolute bottom-12 left-10 h-3 w-3 rounded-full bg-[#f6c648] shadow-[0_0_24px_8px_rgba(246,198,72,.28)] motion-safe:animate-pulse" aria-hidden="true" />
            <div className="absolute inset-y-0 left-0 z-[1] hidden w-24 bg-gradient-to-r from-white/80 to-transparent md:block" />
            <Image src={slides[currentSlide].image} alt={slides[currentSlide].imageAlt} fill priority={currentSlide === 0} sizes="(max-width: 768px) 100vw, 55vw" className="z-[1] object-contain p-3 motion-safe:animate-[hero-float_7s_ease-in-out_infinite] sm:p-6 md:p-8" />
            {/* <div className="absolute bottom-5 right-5 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-lg backdrop-blur sm:bottom-8 sm:right-8">
              <span className="block text-[10px] font-bold uppercase tracking-[.14em] text-slate-500">SkillKwiz promise</span><span className="mt-1 block text-sm font-semibold text-[#123e78]">Fair. Secure. Verified.</span>
            </div> */}
          </div>
        </div>

        <button type="button" onClick={() => move(-1)} aria-label="Previous banner slide" className="absolute left-3 top-[120px] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white bg-white/90 text-[#123e78] shadow-md transition hover:scale-105 hover:bg-white sm:left-5 sm:top-1/2 sm:-translate-y-1/2"><ChevronLeft className="h-5 w-5" /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next banner slide" className="absolute right-3 top-[120px] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white bg-white/90 text-[#123e78] shadow-md transition hover:scale-105 hover:bg-white sm:right-5 sm:top-1/2 sm:-translate-y-1/2"><ChevronRight className="h-5 w-5" /></button>
        <div className="absolute bottom-4 right-1/2 z-20 flex translate-x-1/2 gap-2 md:bottom-6 md:right-12 md:translate-x-0">
          {slides.map((slide, index) => <button key={slide.title} type="button" onClick={() => setCurrentSlide(index)} aria-label={`Show ${slide.title}`} aria-current={index === currentSlide ? "true" : undefined} className={`h-2.5 rounded-full transition-all ${index === currentSlide ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-slate-400/70 hover:bg-slate-600"}`} />)}
        </div>
      </div>
    </section>
  );
}
