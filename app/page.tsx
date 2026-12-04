import LetterCarousel from "@/components/letter-carousel";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[radial-gradient(ellipse_at_top,_#e7f1ff_0%,_#fff_65%)] pb-12 pt-28 sm:pb-16 sm:pt-32">
        <LetterCarousel />
        <div className="mx-auto mt-8 flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-3 px-6 text-sm font-medium text-slate-500 sm:mt-10">
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500" />Secure testing centers</span>
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-blue-600" />Instant assessment insights</span>
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amber-400" />Skills you can trust</span>
        </div>
      </section>
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
