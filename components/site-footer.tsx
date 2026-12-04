import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-[#062f68] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_.8fr_1fr] lg:gap-16">
        <div>
          <Link href="/" aria-label="SkillKwiz home" className="inline-flex items-center gap-3"><Image src="/images/logo.png" alt="" width={42} height={42} className="h-10 w-10" /><span className="text-xl font-bold">Skill<span className="text-[#f6c648]">Kwiz</span></span></Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-blue-100">SkillKwiz helps organizations make confident hiring decisions with verified skill assessments and secure testing.</p>
          <div className="mt-5 flex gap-5 text-sm"><a href="mailto:info@skillkwiz.com?subject=General%20enquiry" className="text-blue-100 underline underline-offset-4 hover:text-white">Contact</a><a href="mailto:info@skillkwiz.com?subject=Sales%20enquiry" className="text-blue-100 underline underline-offset-4 hover:text-white">Sales</a></div>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[.14em] text-white">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm text-blue-100">
            <li><Link className="hover:text-white hover:underline" href="/">Home</Link></li>
            <li><Link className="hover:text-white hover:underline" href="/about">About Us</Link></li>
            <li><Link className="hover:text-white hover:underline" href="/services">Services</Link></li>
            <li><Link className="hover:text-white hover:underline" href="/blog">Blog & Resources</Link></li>
            <li><Link className="hover:text-white hover:underline" href="/signup">Create an account</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[.14em] text-white">Contact information</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-blue-100">
            <p>5th Block, Jayanagar,<br />Bangalore 560041, India</p>
            <p><a href="mailto:info@skillkwiz.com" className="hover:text-white hover:underline">info@skillkwiz.com</a></p>
            <p><a href="tel:+919740377330" className="hover:text-white hover:underline">+91 97403 77330</a></p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15"><p className="mx-auto max-w-7xl px-6 py-4 text-center text-xs text-blue-100">© 2025 SkillKwiz. All rights reserved.</p></div>
    </footer>
  );
}
