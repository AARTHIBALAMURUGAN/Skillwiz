"use client";

import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

export default function ServicesPage() {
  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );

  // Registration success states
  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  // Screen states
  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  // Handle login
  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);

    // Set initial screen based on user type
    if (type === "employer") {
      // In a real app, check if user has completed registration
      // For demo, we'll assume new users need to register
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  // Handle employee registration completion
  const handleEmployeeRegistrationComplete = () => {
    setEmployeeRegistrationSuccess(true);
  };

  // Handle employer registration completion
  const handleEmployerRegistrationComplete = () => {
    setEmployerRegistrationSuccess(true);
  };

  // Continue after employee registration success
  const continueToEmployeeAssessment = () => {
    setEmployeeRegistrationSuccess(false);
    setEmployeeScreen("assessment");
  };

  // Continue after employer registration success
  const continueToEmployerProfile = () => {
    setEmployerRegistrationSuccess(false);
    setEmployerScreen("profile");
  };

  return (
    <div className="services-flow min-h-screen overflow-x-hidden bg-[radial-gradient(ellipse_at_top,_#e7f1ff_0%,_#f8fbff_58%,_#fff_100%)] px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-6xl">
          {!isLoggedIn ? (
            // Login Form
            <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_28px_90px_-40px_rgba(15,48,89,.45)] md:grid-cols-[.9fr_1.1fr]">
              <aside className="relative hidden min-h-[560px] flex-col justify-between overflow-hidden bg-[#0b3b76] p-10 text-white md:flex"><div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url('/images/homepage/1.png')", backgroundSize: "cover", backgroundPosition: "center" }} /><p className="relative text-xs font-bold uppercase tracking-[.18em] text-blue-100">SkillKwiz services</p><div className="relative"><p className="text-sm font-semibold uppercase tracking-[.18em] text-[#f6c648]">Skills you can trust</p><h2 className="mt-4 text-4xl font-bold leading-tight">Assess with confidence.</h2><p className="mt-4 max-w-sm text-white/80">Set up your account, manage assessment requests, and review candidate reports in one place.</p></div><p className="relative text-sm text-white/70">A simpler way to assess talent with confidence.</p></aside>
              <div className="p-7 sm:p-10 md:p-12"><LoginForm onLogin={handleLogin} /></div>
            </div>
          ) : (
            // Logged in content
            <>
              {/* Back button - only shown on assessment screen */}
              {userType === "employee" && employeeScreen === "assessment" && (
                <button
                  onClick={() => setEmployeeScreen("registration")}
                  className="mb-4 text-slate-700 transition hover:text-blue-800" aria-label="Back to registration"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
              )}

              {/* Content Panel */}
              {userType === "employee" ? (
                <div className={employeeScreen === "assessment" && !employeeRegistrationSuccess ? "mx-auto max-w-4xl" : "service-panel rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl sm:p-10"}>
                  {employeeRegistrationSuccess ? (
                    <SuccessMessage
                      title="Registration Successful!"
                      message="Your employee account has been created successfully. You can now proceed to schedule your assessment."
                      buttonText="Continue to Assessment"
                      onContinue={continueToEmployeeAssessment}
                    />
                  ) : employeeScreen === "registration" ? (
                    <EmployeeRegistration
                      onNext={handleEmployeeRegistrationComplete}
                    />
                  ) : (
                    <ScheduleAssessment />
                  )}
                </div>
              ) : (
                <>
                  {/* Employer Screens */}
                  {employerRegistrationSuccess ? (
                    <div className="service-panel rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
                      <SuccessMessage
                        title="Registration Successful!"
                        message="Your employer account has been created successfully. You can now access all employer features."
                        buttonText="Continue to Profile"
                        onContinue={continueToEmployerProfile}
                      />
                    </div>
                  ) : employerScreen === "registration" ? (
                    <div className="service-panel rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
                      <EmployerRegistration
                        onSubmit={handleEmployerRegistrationComplete}
                      />
                    </div>
                  ) : (
                    <>
                      {/* Employer Navigation Tabs */}
                      <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
                        <div className="grid grid-cols-3 gap-1">
                          <button
                            onClick={() => setEmployerScreen("profile")}
                            className={`rounded-xl px-4 py-3 text-center text-sm font-semibold transition ${
                              employerScreen === "profile"
                                ? "bg-blue-800 text-white"
                                : "text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            Profile
                          </button>
                          <button
                            onClick={() => setEmployerScreen("assessment")}
                            className={`rounded-xl px-4 py-3 text-center text-sm font-semibold transition ${
                              employerScreen === "assessment"
                                ? "bg-blue-800 text-white"
                                : "text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            Assessment Request
                          </button>
                          <button
                            onClick={() => setEmployerScreen("candidates")}
                            className={`rounded-xl px-4 py-3 text-center text-sm font-semibold transition ${
                              employerScreen === "candidates"
                                ? "bg-blue-800 text-white"
                                : "text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            Candidate List
                          </button>
                        </div>
                      </div>

                      {/* Employer Content */}
                      <div className="service-panel rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
                        {employerScreen === "profile" && <EmployerProfile />}
                        {employerScreen === "assessment" && (
                          <EmployerAssessmentRequest />
                        )}
                        {employerScreen === "candidates" && (
                          <EmployerCandidateList />
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
      </div>
    </div>
  );
}
