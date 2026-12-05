"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

interface LoginFormProps { onLogin: (userType: "employer" | "employee") => void; }
const fieldClass = "w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-700 focus:ring-4 focus:ring-blue-100";

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onLogin(userType);
  };

  return (
    <div className="text-slate-900">
      <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-700">Welcome back</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Sign in to SkillKwiz</h1>
      <p className="mt-2 text-sm text-slate-600">Choose your account type and continue to your workspace.</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <fieldset><legend className="mb-2 text-sm font-semibold text-slate-700">I am an</legend><div className="grid grid-cols-2 gap-3">
          {(["employee", "employer"] as const).map((type) => <button key={type} type="button" aria-pressed={userType === type} onClick={() => setUserType(type)} className={`rounded-xl border px-4 py-3 text-sm font-semibold capitalize transition ${userType === type ? "border-blue-700 bg-blue-50 text-blue-800 ring-2 ring-blue-100" : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"}`}>{type}</button>)}
        </div></fieldset>
        <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">Email address<span className="relative mt-1.5 block"><Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" /><input id="login-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" required className={`${fieldClass} pr-4`} /></span></label>
        <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">Password<span className="relative mt-1.5 block"><Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" /><input id="login-password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required className={`${fieldClass} pr-12`} /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-2.5 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"><Eye className={`${showPassword ? "hidden" : "block"} h-4 w-4`} /><EyeOff className={`${showPassword ? "block" : "hidden"} h-4 w-4`} /></button></span></label>
        <div className="flex items-center justify-between gap-3 text-sm"><label className="inline-flex items-center gap-2 text-slate-600"><input type="checkbox" className="h-4 w-4 rounded accent-blue-700" />Remember me</label><a href="mailto:info@skillkwiz.com?subject=Password%20reset" className="font-medium text-blue-800 underline underline-offset-2">Forgot password?</a></div>
        <button type="submit" className="w-full rounded-xl bg-[#f73e5d] px-5 py-3.5 font-semibold text-white shadow-md shadow-rose-100 transition hover:-translate-y-0.5 hover:bg-[#dd2d4c]">Sign In</button>
        <p className="text-center text-sm text-slate-600">New to SkillKwiz? <Link href="/signup" className="font-semibold text-blue-800 underline underline-offset-2">Create an account</Link></p>
      </form>
    </div>
  );
}
