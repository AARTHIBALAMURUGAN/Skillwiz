"use client";

import { useState, type FormEvent } from "react";
import { Info, Calendar, Clock, CheckCircle, Download } from "lucide-react";
import { createTextPdf } from "@/lib/pdf";

const companies = ["Microsoft", "Google", "Amazon", "Facebook"];

type SubmittedDetails = {
  company: string;
  country: string;
  postalCode: string;
  centre: string;
  centreName: string;
  centreAddress: string;
  date: string;
  time: string;
};

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState("Microsoft");
  const [submittedDetails, setSubmittedDetails] = useState<SubmittedDetails | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSubmittedDetails({
      company: selectedCompany,
      country: String(data.get("country")),
      postalCode: String(data.get("postalCode")),
      centre: String(data.get("centre")),
      centreName: String(data.get("centreName")),
      centreAddress: String(data.get("centreAddress")),
      date: String(data.get("date")),
      time: String(data.get("time")),
    });
  };

  const downloadReport = () => {
    if (!submittedDetails) return;
    const report = createTextPdf("SkillKwiz - Sample Assessment Booking Report", [
      "This demonstration report was generated from the submitted assessment-center details.",
      "",
      `Authorized employer: ${submittedDetails.company}`,
      `Country: ${submittedDetails.country}`,
      `Postal code: ${submittedDetails.postalCode}`,
      `Assessment center: ${submittedDetails.centreName}`,
      `Center type: ${submittedDetails.centre}`,
      `Center address: ${submittedDetails.centreAddress}`,
      `Requested date: ${submittedDetails.date}`,
      `Requested time: ${submittedDetails.time}`,
      "",
      "Booking status: Submitted for demonstration",
    ]);
    const url = URL.createObjectURL(new Blob([report], { type: "application/pdf" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `skillkwiz-assessment-report-${submittedDetails.postalCode}.pdf`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (submittedDetails) {
    return (
      <section className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-[#102a4d]/80 p-6 text-center text-white shadow-2xl sm:p-10" aria-live="polite">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/15"><CheckCircle className="h-10 w-10 text-emerald-300" /></div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[.16em] text-emerald-200">Submission received</p>
        <h1 className="mt-2 text-3xl font-bold">Thank you!</h1>
        <p className="mx-auto mt-3 max-w-lg leading-7 text-blue-100">Your assessment-center details for {submittedDetails.company} have been submitted.</p>
        <div className="mx-auto mt-7 grid max-w-lg gap-3 rounded-2xl bg-white/5 p-5 text-left text-sm sm:grid-cols-2">
          <p><span className="block text-blue-200">Center</span><strong>{submittedDetails.centreName}</strong></p>
          <p><span className="block text-blue-200">Location</span><strong>{submittedDetails.country}, {submittedDetails.postalCode}</strong></p>
          <p><span className="block text-blue-200">Appointment</span><strong>{submittedDetails.date} · {submittedDetails.time}</strong></p>
          <p><span className="block text-blue-200">Center type</span><strong>{submittedDetails.centre}</strong></p>
        </div>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={downloadReport} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f6c648] px-6 py-3 font-semibold text-[#102a4d] shadow transition hover:-translate-y-0.5 hover:bg-[#ffda68]"><Download className="h-4 w-4" />View Report</button>
          <button type="button" onClick={() => setSubmittedDetails(null)} className="rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10">Schedule another</button>
        </div>
        <p className="mt-4 text-xs text-blue-200">View Report downloads a sample PDF with the details you submitted.</p>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-3xl text-white">
      <h1 className="text-center text-3xl font-bold">Schedule Assessment</h1>
      <p className="mt-2 text-center text-blue-100">Choose an authorized employer and enter your preferred assessment-center details.</p>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Authorized employer">
        {companies.map((company) => <button key={company} type="button" aria-pressed={selectedCompany === company} onClick={() => setSelectedCompany(company)} className={`rounded-xl border px-4 py-3 font-medium transition ${selectedCompany === company ? "border-emerald-300 bg-emerald-500/15 text-white ring-2 ring-emerald-300/20" : "border-white/15 bg-white/5 text-blue-100 hover:bg-white/10"}`}>{company}</button>)}
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-200/10 bg-[#2d5184]/60 p-4 text-sm leading-6 text-blue-50"><Info className="mt-0.5 h-5 w-5 shrink-0 text-[#f6c648]" /><p>{selectedCompany} has authorized you to schedule an assessment. Complete all center and appointment details to continue.</p></div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5 rounded-2xl border border-white/10 bg-[#102a4d]/65 p-5 sm:p-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium">Country<select name="country" required defaultValue="" className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0b1d35] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-300"><option value="" disabled>Select a country</option><option>India</option><option>United States</option><option>United Kingdom</option></select></label>
          <label className="text-sm font-medium">Postal / ZIP code<input name="postalCode" required inputMode="numeric" autoComplete="postal-code" placeholder="Enter postal code" className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0b1d35] px-4 py-3 text-white outline-none placeholder:text-blue-200/50 focus:ring-2 focus:ring-blue-300" /></label>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium">Assessment center type<select name="centre" required defaultValue="" className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0b1d35] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-300"><option value="" disabled>Select a center type</option><option>SkillKwiz Testing Center</option><option>Employer Testing Center</option><option>Partner Testing Center</option></select></label>
          <label className="text-sm font-medium">Center name<input name="centreName" required autoComplete="organization" placeholder="Enter testing center name" className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0b1d35] px-4 py-3 text-white outline-none placeholder:text-blue-200/50 focus:ring-2 focus:ring-blue-300" /></label>
        </div>
        <label className="block text-sm font-medium">Center address<textarea name="centreAddress" required rows={2} placeholder="Street address and area" className="mt-1.5 w-full resize-y rounded-xl border border-white/15 bg-[#0b1d35] px-4 py-3 text-white outline-none placeholder:text-blue-200/50 focus:ring-2 focus:ring-blue-300" /></label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium">Preferred date<span className="relative mt-1.5 block"><input name="date" type="date" required className="w-full rounded-xl border border-white/15 bg-[#0b1d35] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-300" /><Calendar className="pointer-events-none absolute right-4 top-3 h-5 w-5 text-blue-200" /></span></label>
          <label className="text-sm font-medium">Preferred time<span className="relative mt-1.5 block"><input name="time" type="time" required className="w-full rounded-xl border border-white/15 bg-[#0b1d35] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-300" /><Clock className="pointer-events-none absolute right-4 top-3 h-5 w-5 text-blue-200" /></span></label>
        </div>
        <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] px-6 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110">Submit center details</button>
      </form>
    </div>
  );
}
