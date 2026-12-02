import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Info,
  ShieldAlert,
  BookOpenText,
  ArrowRight,
} from 'lucide-react';
import {
  PROCESS_DISCLAIMER,
  PROCESS_STEPS,
  RAISE_REQUEST_STEPS,
  WHILE_YOU_WAIT_TIPS,
} from '../data/compassData';
import Breadcrumbs from '../components/Breadcrumbs';
import FallbackSupportCard from '../components/FallbackSupportCard';

export default function WhatHappensNextPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <Breadcrumbs
        items={[{ label: 'What Happens Next' }]}
        backTo="/who-can-help"
        backLabel="Back to Contacts"
      />

      {/* Page Header */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-3">
        <h1 className="text-2xl font-bold text-[#0F294A] sm:text-3xl">
          What Happens Next – Understand the Process
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Knowing what happens after you speak to someone or submit a formal request makes it
          much easier to stay calm and follow up on time.
        </p>
      </section>

      {/* Visual Step-by-Step Process */}
      <section aria-labelledby="process-flow-heading" className="space-y-4">
        <div>
          <h2 id="process-flow-heading" className="text-xl font-bold text-[#0F294A]">
            Step-by-Step Process
          </h2>
          <p className="text-sm text-slate-600">
            Follow these six steps from the moment you notice a problem.
          </p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.stepNumber}
              className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F294A] text-sm font-bold text-white">
                    {item.stepNumber}
                  </span>
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* How to Raise a Request + While You Wait */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* How to Raise a Request */}
        <section
          aria-labelledby="raise-request-heading"
          className="rounded-3xl border border-blue-200 bg-white p-6 sm:p-7 shadow-2xs space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 border border-blue-200">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="raise-request-heading" className="text-lg font-bold text-[#0F294A]">
                How to Raise a Request
              </h2>
              <p className="text-xs text-slate-500">
                General checklist for using the official university portal
              </p>
            </div>
          </div>

          <ol className="space-y-3">
            {RAISE_REQUEST_STEPS.map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#0F294A]">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span>
              Help Compass does not provide an RMS login or connect to official university
              portals. Always sign in only on official channels shared by the university.
            </span>
          </div>
        </section>

        {/* While You Wait */}
        <section
          aria-labelledby="while-you-wait-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="while-you-wait-heading" className="text-lg font-bold text-[#0F294A]">
                While You Wait
              </h2>
              <p className="text-xs text-slate-500">
                Simple habits so you stay prepared for updates or follow-ups
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {WHILE_YOU_WAIT_TIPS.map((tip) => (
              <li key={tip} className="flex items-start gap-3 text-sm text-slate-700">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/my-request?new=1"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1a3d6b]"
            >
              <ClipboardList className="h-4 w-4" aria-hidden="true" />
              <span>Save Reference in My Request</span>
            </Link>
            <Link
              to="/plain-words"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <BookOpenText className="h-4 w-4" aria-hidden="true" />
              <span>Check Terms in Plain Words</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>

      {/* Disclaimer */}
      <div
        role="note"
        className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <p>{PROCESS_DISCLAIMER}</p>
      </div>

      <FallbackSupportCard />
    </div>
  );
}
