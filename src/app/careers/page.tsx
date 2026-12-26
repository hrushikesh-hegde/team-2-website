"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  Search,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { jobOpenings, JobOpening } from "@/data/charvex";

export default function CareersPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [selectedJob, setSelectedJob] = useState<JobOpening>(jobOpenings[0]);
  const [applyJob, setApplyJob] = useState<JobOpening | null>(null);

  // Application form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const departments = ["All", "Engineering", "AI & Data", "Design", "Cloud & DevOps", "Internship"];

  const filteredJobs = jobOpenings.filter((job) => {
    const matchesDept = department === "All" || job.department === department;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.skills.some((s) => s.toLowerCase().includes(q)) ||
      job.location.toLowerCase().includes(q);
    return matchesDept && matchesSearch;
  });

  const handleFileChange = (file: File | null) => {
    setFileError("");
    if (!file) return;
    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    const extValid = /\.(pdf|doc|docx)$/i.test(file.name);
    if (!allowed.includes(file.type) && !extValid) {
      setFileError("Please upload a PDF, DOC, or DOCX resume file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError("Resume file size must be under 5 MB.");
      return;
    }
    setResumeFile(file);
  };

  const openApplyModal = (job: JobOpening) => {
    setApplyJob(job);
    setSubmitted(false);
    setFileError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      setFileError("Please attach your resume (PDF/DOC/DOCX) before submitting.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        badge="Careers & Internship Academy"
        breadcrumb="Careers"
        title="Build Production Software, 3D Experiences & AI Systems With Us"
        description="Explore full-time engineering, design, AI, and structured internship opportunities at Charvex Global LLP. Select any opening to review eligibility, skills, and apply directly with your resume."
      />

      <section className="bg-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search & Filter Controls */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by role, skill (React, Python, 3D) or location..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setDepartment(dept)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      department === dept
                        ? "bg-slate-950 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Two-Column Job Board: Left Listings, Right Detailed Spec */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Job List */}
            <div className="lg:col-span-5 space-y-3.5">
              {filteredJobs.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                  <p className="text-sm font-semibold text-slate-900">No matching roles found</p>
                  <p className="mt-1 text-xs text-slate-500">Try clearing your search or switching department filters.</p>
                </div>
              ) : (
                filteredJobs.map((job) => {
                  const active = selectedJob.id === job.id;
                  return (
                    <motion.button
                      key={job.id}
                      type="button"
                      whileHover={{ x: 3 }}
                      onClick={() => setSelectedJob(job)}
                      className={`w-full rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                        active
                          ? "border-blue-500 bg-white shadow-md shadow-blue-900/5 ring-1 ring-blue-500/20"
                          : "border-slate-200 bg-white/90 hover:border-blue-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            job.type === "Internship"
                              ? "bg-teal-50 text-teal-700"
                              : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {job.department} • {job.type}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">{job.experience}</span>
                      </div>

                      <h3 className="mt-3 font-display text-base font-bold text-slate-950">
                        {job.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{job.summary}</p>

                      <div className="mt-3.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-blue-600" />
                          {job.location}
                        </span>
                      </div>
                    </motion.button>
                  );
                })
              )}
            </div>

            {/* Detailed Job Description Panel */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <motion.div
                key={selectedJob.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-slate-100 pb-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      {selectedJob.department} • {selectedJob.type}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-bold text-slate-950">
                      {selectedJob.title}
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-blue-600" />
                        {selectedJob.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-teal-600" />
                        Exp: {selectedJob.experience}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-indigo-600" />
                        {selectedJob.compensation}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openApplyModal(selectedJob)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      Role Overview
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {selectedJob.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      Required Skills
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedJob.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-1 font-mono text-xs font-semibold text-blue-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        Eligibility Criteria
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {selectedJob.eligibility.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                            <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        Key Responsibilities
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {selectedJob.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                            <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      Direct review by Charvex Engineering Leads within 5 business days.
                    </span>
                    <button
                      type="button"
                      onClick={() => openApplyModal(selectedJob)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 cursor-pointer"
                    >
                      <span>Submit Application</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Modal with Resume Upload */}
      <AnimatePresence>
        {applyJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-xs p-4"
            onClick={() => setApplyJob(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close application modal"
                onClick={() => setApplyJob(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>

              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-950">
                    Application Received
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-slate-600">
                    Thank you, <span className="font-semibold text-slate-900">{fullName}</span>. Your application and resume (<span className="font-mono text-xs">{resumeFile?.name}</span>) for{" "}
                    <span className="font-semibold text-blue-700">{applyJob.title}</span> have been logged for review by our engineering team.
                  </p>
                  <button
                    type="button"
                    onClick={() => setApplyJob(null)}
                    className="mt-4 inline-flex items-center justify-center rounded-xl bg-slate-950 px-6 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    Return to Careers
                  </button>
                </div>
              ) : (
                <>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    Apply for Position
                  </span>
                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-slate-950">
                    {applyJob.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {applyJob.location} • {applyJob.type} • {applyJob.experience}
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your Full Name"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                          Relevant Experience *
                        </label>
                        <input
                          required
                          type="text"
                          value={experienceYears}
                          onChange={(e) => setExperienceYears(e.target.value)}
                          placeholder="e.g. 2 Years / Final Year Student"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                        GitHub / Portfolio / LinkedIn URL
                      </label>
                      <input
                        type="url"
                        value={portfolioUrl}
                        onChange={(e) => setPortfolioUrl(e.target.value)}
                        placeholder="https://github.com/username"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    {/* Resume Upload Dropzone */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Resume / CV Upload (PDF, DOC, DOCX • Max 5MB) *
                      </label>
                      <label
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          handleFileChange(e.dataTransfer.files?.[0] || null);
                        }}
                        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 px-4 py-6 text-center hover:border-blue-500 hover:bg-blue-50/40 transition-colors"
                      >
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          className="hidden"
                          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                        />
                        {resumeFile ? (
                          <div className="flex items-center gap-3 text-left">
                            <FileText className="h-7 w-7 text-blue-600 shrink-0" />
                            <div>
                              <div className="text-xs font-bold text-slate-900">{resumeFile.name}</div>
                              <div className="text-[11px] text-slate-500">
                                {(resumeFile.size / 1024).toFixed(1)} KB • Ready to upload
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            <Upload className="h-7 w-7 text-blue-600" />
                            <p className="mt-2 text-xs font-semibold text-slate-800">
                              Click to browse or drag & drop your resume
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-500">
                              Accepted formats: PDF, DOC, DOCX (up to 5 MB)
                            </p>
                          </>
                        )}
                      </label>
                      {fileError && <p className="mt-1.5 text-xs font-medium text-red-600">{fileError}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Brief Note / Why Charvex?
                      </label>
                      <textarea
                        rows={3}
                        value={coverNote}
                        onChange={(e) => setCoverNote(e.target.value)}
                        placeholder="Highlight relevant projects, 3D/AI builds, or availability..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setApplyJob(null)}
                        className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
                      >
                        <span>Submit Application</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
