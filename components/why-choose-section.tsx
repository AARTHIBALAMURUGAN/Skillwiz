import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/reveal-on-scroll";

const benefits = [
  { title: "Skill Library", image: "/images/homepage/books.gif", description: "Explore technical, professional, and soft skill assessments in one thoughtfully curated library." },
  { title: "Secure Testing", image: "/images/homepage/guard.gif", description: "Help protect assessment integrity with secure, proctored testing and candidate verification." },
  { title: "Flexible Pricing", image: "/images/homepage/dollar.gif", description: "Choose a credit-based plan that fits your hiring needs, from a few candidates to enterprise scale." },
];

export default function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-[#082f67] py-20 text-white sm:py-24">
      <div className="absolute inset-0 opacity-20" aria-hidden="true"><Image src="/images/homepage/why_choose_banner_2.png" alt="" fill className="object-cover" /></div>
      <div className="absolute -right-28 top-0 h-96 w-96 rounded-full bg-blue-400/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[.16em] text-[#f6c648]">Built for confident hiring</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Why Choose SkillKwiz?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">Bring skill assessment, secure testing, and hiring insights together in one clear experience.</p>
        </RevealOnScroll>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit, index) => <RevealOnScroll key={benefit.title} delay={index * 130}><article className="group rounded-3xl border border-white/10 bg-white p-7 text-center text-slate-800 shadow-xl shadow-blue-950/20 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-blue-50"><Image src={benefit.image} alt="" width={80} height={80} className="h-full w-full object-contain" /></div>
            <h3 className="mt-5 text-xl font-bold text-[#123e78]">{benefit.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{benefit.description}</p>
          </article></RevealOnScroll>)}
        </div>
        <RevealOnScroll className="mt-14 text-center" delay={150}>
          <h3 className="text-2xl font-bold">Ready to see skills more clearly?</h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-blue-100">Take the first step toward a more consistent and informed hiring process.</p>
          <Link href="/signup" className="mt-6 inline-flex rounded-full bg-[#f6c648] px-7 py-3 font-semibold text-[#123e78] shadow-md transition hover:-translate-y-0.5 hover:bg-[#ffd966]">Join SkillKwiz</Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
