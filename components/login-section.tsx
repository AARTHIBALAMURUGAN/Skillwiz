import Image from "next/image";
import Link from "next/link";
import { Play, ShieldCheck } from "lucide-react";

export default function LoginSection() {
  return (
    <section className="relative overflow-hidden bg-[#000c2a] py-16 sm:py-20">
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-2xl md:grid-cols-2">
          <div className="relative flex min-h-[400px] flex-col items-center justify-center bg-gradient-to-br from-[#0b3b76] via-[#104b8f] to-[#082c60] p-6 sm:p-10">
            <div className="absolute left-8 top-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur"><ShieldCheck className="h-4 w-4" />Verified Skill Library</div>
            <Image src="/images/homepage/Frame 7.png" alt="Skill assessment library with reports, search, and candidate icons" width={663} height={492} className="w-full max-w-[560px] object-contain drop-shadow-sm" />
            <Link href="/about#overview-video" className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#123e78] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50"><Play className="ml-0.5 h-3 w-3 fill-current" /></span>Watch the overview</Link>
          </div>

          <div className="flex items-center bg-white p-7 text-slate-900 sm:p-10">
            <div className="w-full">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-700">Welcome back</p>
              <h2 className="mt-2 text-2xl font-bold">Sign in to SkillKwiz</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">Continue to your assessments and verified skill reports.</p>
              <div className="mt-7 space-y-4">
                <label className="block text-sm font-medium text-slate-700">Email address<input type="email" placeholder="you@company.com" className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-700 focus:ring-4 focus:ring-blue-100" /></label>
                <label className="block text-sm font-medium text-slate-700">Password<input type="password" placeholder="Enter your password" className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-700 focus:ring-4 focus:ring-blue-100" /></label>
                <div className="flex items-center justify-between gap-3 text-sm"><label className="inline-flex items-center gap-2 text-slate-600"><input type="checkbox" className="h-4 w-4 rounded accent-blue-700" />Remember me</label><a href="mailto:info@skillkwiz.com?subject=Password%20reset" className="font-medium text-blue-800 underline underline-offset-2">Forgot password?</a></div>
                <Link href="/services" className="block rounded-xl bg-[#f73e5d] px-5 py-3 text-center font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#dd2d4c]">Sign In</Link>
              </div>
              <p className="mt-6 text-center text-sm text-slate-600">New to SkillKwiz? <Link href="/signup" className="font-semibold text-blue-800 underline underline-offset-4">Create an account</Link></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
