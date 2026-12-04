"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SignUpPage() {
  const [role, setRole] = useState<"employee" | "employer">("employee");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="min-h-[80vh] bg-[radial-gradient(ellipse_at_top,_#e7f1ff_0%,_#f8fbff_58%,_#fff_100%)] px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_28px_90px_-40px_rgba(15,48,89,.45)] md:grid-cols-[.9fr_1.1fr]">
        <div className="relative hidden min-h-[560px] flex-col justify-between overflow-hidden bg-[#0b3b76] p-10 text-white md:flex">
          <div className="absolute inset-0 opacity-25"><Image src="/images/homepage/1.png" alt="" fill className="object-cover" /></div>
          <div className="relative"><div className="flex items-center gap-3"><Image src="/images/logo.png" alt="" width={42} height={42} /><span className="text-xl font-bold">SkillKwiz</span></div></div>
          <div className="relative"><p className="text-sm font-semibold uppercase tracking-[.18em] text-[#f6c648]">Verified skills. Better hiring.</p><h1 className="mt-4 text-4xl font-bold leading-tight">Make your next skill count.</h1><p className="mt-4 max-w-sm text-white/80">Create an account to explore trusted assessments and make skills easier to see.</p></div>
          <p className="relative text-sm text-white/60">A simpler way to assess talent with confidence.</p>
        </div>

        <div className="p-7 sm:p-10 md:p-12">
          {submitted ? <div className="flex min-h-[440px] flex-col items-center justify-center text-center"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-3xl text-emerald-600">✓</div><h2 className="mt-5 text-2xl font-bold text-slate-900">Thanks for your interest</h2><p className="mt-2 max-w-sm text-slate-600">This project has no account service connected yet. Contact our team to finish setting up your SkillKwiz account.</p><a href="mailto:info@skillkwiz.com?subject=SkillKwiz%20account%20request" className="mt-6 rounded-full bg-[#f73e5d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#dd2d4c]">Contact SkillKwiz</a><button type="button" onClick={() => setSubmitted(false)} className="mt-4 text-sm font-semibold text-blue-800 underline underline-offset-4">Back to sign up</button></div> : <>
            <p className="text-sm font-bold uppercase tracking-[.14em] text-blue-700">Get started</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Create your account</h2><p className="mt-2 text-slate-600">Choose how you’ll use SkillKwiz.</p>
            <div className="mt-7 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
              {(["employee", "employer"] as const).map((item) => <button key={item} type="button" role="radio" aria-checked={role === item} onClick={() => setRole(item)} className={`rounded-2xl border p-4 text-left transition ${role === item ? "border-blue-700 bg-blue-50 ring-2 ring-blue-100" : "border-slate-200 hover:border-slate-400"}`}><span className="block text-base font-semibold capitalize text-slate-900">{item}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{item === "employee" ? "Take assessments and share verified skills" : "Assess candidates and simplify hiring"}</span></button>)}
            </div>
            <form className="mt-6 space-y-4" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
              <label className="block text-sm font-medium text-slate-700">Full name<input required autoComplete="name" className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-100" placeholder="Your name" /></label>
              {role === "employer" && <label className="block text-sm font-medium text-slate-700">Company<input required autoComplete="organization" className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-100" placeholder="Company name" /></label>}
              <label className="block text-sm font-medium text-slate-700">Work email<input required type="email" autoComplete="email" className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-100" placeholder="you@company.com" /></label>
              <label className="block text-sm font-medium text-slate-700">Create password<input required minLength={8} type="password" autoComplete="new-password" className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-100" placeholder="At least 8 characters" /></label>
              <button type="submit" className="w-full rounded-xl bg-[#f73e5d] px-5 py-3.5 font-semibold text-white shadow-md shadow-rose-100 transition hover:-translate-y-0.5 hover:bg-[#dd2d4c]">Create {role} account</button>
            </form>
            <p className="mt-5 text-center text-sm text-slate-600">Already have an account? <Link href="/services" className="font-semibold text-blue-800 underline underline-offset-4">Sign in</Link></p>
          </>}
        </div>
      </div>
    </section>
  );
}
