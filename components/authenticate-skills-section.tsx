import Image from "next/image";
import RevealOnScroll from "@/components/reveal-on-scroll";

const leftImages = [
  { src: "/images/homepage/skills_1.png", alt: "Professional working at night" },
  { src: "/images/homepage/skills_2.png", alt: "Professional in a technology environment" },
];

const rightImages = [
  { src: "/images/homepage/skills_3.png", alt: "Professional working at a computer" },
  { src: "/images/homepage/skills_4.png", alt: "Business professional reviewing a digital interface" },
];

function ImagePair({ images, side }: { images: typeof leftImages; side: "left" | "right" }) {
  const firstPosition = side === "left" ? "md:left-0 md:top-0 md:-rotate-6" : "md:right-0 md:top-0 md:rotate-6";
  const secondPosition = side === "left" ? "md:bottom-0 md:right-0 md:rotate-6" : "md:bottom-0 md:left-0 md:-rotate-6";

  return (
    <div className="grid grid-cols-2 gap-3 md:relative md:h-[390px] md:block">
      <div className={`relative h-44 overflow-hidden rounded-2xl bg-slate-100 shadow-lg ring-4 ring-white transition duration-500 hover:z-10 hover:scale-[1.025] sm:h-56 md:absolute md:h-[78%] md:w-[62%] ${firstPosition} gentle-float`}>
        <Image src={images[0].src} alt={images[0].alt} fill sizes="(max-width: 768px) 45vw, 24vw" className="object-cover" />
      </div>
      <div className={`relative h-44 overflow-hidden rounded-2xl bg-slate-100 shadow-lg ring-4 ring-white transition duration-500 hover:z-10 hover:scale-[1.025] sm:h-56 md:absolute md:h-[78%] md:w-[62%] ${secondPosition} gentle-float-delayed`}>
        <Image src={images[1].src} alt={images[1].alt} fill sizes="(max-width: 768px) 45vw, 24vw" className="object-cover" />
      </div>
    </div>
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,_#fff_0%,_#f2f7fd_62%,_#eaf2fb_100%)] py-14 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-12 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-rose-100/60 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_1.05fr_1fr] md:gap-9 lg:gap-12">
          <div className="order-2 md:order-1"><ImagePair images={leftImages} side="left" /></div>

          <RevealOnScroll className="order-1 mx-auto max-w-2xl text-center md:order-2">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#f73e5d]">Trusted talent insights</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#00418d] sm:text-4xl">
              Authenticate Skills,<br className="hidden sm:block" /> Simplify Hiring
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600">
              SkillKwiz helps organizations evaluate people accurately in their chosen fields. Secure testing centers provide authenticated assessments and verified reports, so hiring teams can make confident decisions without lengthy technical interviews.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs font-semibold text-slate-600 sm:text-sm">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-blue-800">Verified assessments</span>
              <span className="rounded-full bg-rose-50 px-4 py-2 text-rose-700">Secure testing</span>
            </div>
          </RevealOnScroll>

          <div className="order-3"><ImagePair images={rightImages} side="right" /></div>
        </div>
      </div>
    </section>
  );
}
