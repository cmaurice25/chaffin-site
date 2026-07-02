"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

type CaseStudy = {
  tag: string;
  title: string;
  body: string;
  outcome: string;
  tech: string[];
  proves: string;
};

const caseStudies: CaseStudy[] = [
  {
    tag: "Production AI",
    title: "Gave a customer-success team its first real measurement",
    body:
      "CS signals were scattered across Slack, email, and project boards, with no way to know what was urgent, who owned it, or whether it was resolved. I built a production AI pipeline (Python/FastAPI, Claude) that enriches, prioritizes, and auto-closes support tasks and flags stalled orders straight from Slack.",
    outcome:
      "Deployed to production on Railway with CI/CD; ran as a working pilot processing dozens of tasks a day and introduced CS measurement where none existed. The prototype catalyzed a team-built tool.",
    tech: ["Python", "FastAPI", "Claude AI", "Railway", "MongoDB", "Slack"],
    proves: "I ship deployed software that changes how a team works.",
  },
  {
    tag: "AI Product",
    title: "Cut a 50-thread-a-day inbox down to what actually matters",
    body:
      "A single person covering a large book of accounts burns the morning asking 'is this even mine, and what is the story behind it?' I built a scheduled AI inbox agent that resolves ownership against the CRM and order database, drops the noise, and drafts grounded replies into one ranked Slack digest.",
    outcome:
      "Saves 5 to 7 hours per week per user, measured bottom-up against a real week of inbox volume.",
    tech: ["Python", "Claude AI", "Gmail API", "CRM", "Slack"],
    proves: "I turn 'this is overwhelming' into a measured system with a concrete time return.",
  },
  {
    tag: "Client Delivery",
    title: "Put a field team's purchasing in their pocket",
    body:
      "A field-services company ran purchasing through back-office re-keying. I built a ServiceTitan automation (TypeScript serverless on Vercel plus a Google Apps Script app): a technician picks a job and approved vendor, creates a purchase order, and snaps a receipt, all from a phone in three taps.",
    outcome:
      "Working, deployed, v1.0.0. Receipts auto-attach, status auto-advances, and the full PO to Bill chain runs through the API instead of manual entry.",
    tech: ["TypeScript", "Vercel", "ServiceTitan API", "Google Apps Script", "OAuth2"],
    proves: "I ship real client software against third-party APIs, end to end.",
  },
  {
    tag: "Operations at Scale",
    title: "Kept a steep supply-chain ramp shipping on time",
    body:
      "A deep-tech supply-chain cluster ramped hard, exactly where operations usually break. I owned open-order, customs, and quality execution, backed by tooling I built: a live portfolio value model, a multi-source open-order tracker, and a customs-readiness classifier.",
    outcome:
      "Kept a 130-order program shipping on time through a ~4.8x jump in monthly volume; root-caused recurring customs holds to a tariff misclassification and drove the fix.",
    tech: ["Python", "MongoDB", "Metabase", "Customs / HTS"],
    proves: "I hold quality and on-time delivery together when volume spikes.",
  },
  {
    tag: "0 to 1",
    title: "Built a service business from zero to 100+ clients",
    body:
      "Starting from nothing means no playbook: no sales process, no service standards, no way to keep quality consistent while adding people. I built all of it: the full sales cycle, SOPs, quality control, training, pricing, and marketing.",
    outcome:
      "Grew to 100+ recurring clients with documented systems. One client outcome on file: saved 10+ hours a month and earned 3 referrals in two months.",
    tech: ["Operations", "SOPs", "Quality Control", "Go-to-Market"],
    proves: "I go 0 to 1 and build systems that scale without me in every loop.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen px-4 sm:px-8 pb-24">
      {/* Header */}
      <section className="max-w-5xl mx-auto pt-8 pb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400"
        >
          Selected Work
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight"
        >
          Proof I ship.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-4 max-w-2xl mx-auto text-gray-400 text-base sm:text-lg leading-relaxed"
        >
          Production AI, operating systems, and 0-to-1 builds. Each of these is a real
          thing I designed and shipped, not a slide. Client details are generalized; the
          outcomes are exactly what happened.
        </motion.p>
      </section>

      {/* Case study grid */}
      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {caseStudies.map((cs) => (
          <motion.article
            key={cs.title}
            variants={item}
            className="flex flex-col rounded-2xl border border-gray-800 bg-gray-900/60 p-6 sm:p-7 hover:border-emerald-500/50 transition-colors"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
              {cs.tag}
            </span>
            <h2 className="mt-2 text-xl font-bold leading-snug text-gray-50">
              {cs.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">{cs.body}</p>

            <div className="mt-4 flex items-start gap-2 rounded-lg bg-emerald-500/10 p-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
              <p className="text-sm leading-relaxed text-emerald-100">{cs.outcome}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {cs.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-gray-800 px-2.5 py-0.5 text-xs text-gray-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <p className="mt-4 border-t border-gray-800 pt-3 text-sm italic text-gray-500">
              Proves: {cs.proves}
            </p>
          </motion.article>
        ))}
      </motion.section>

      {/* Closing CTA */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="max-w-5xl mx-auto mt-16 rounded-2xl border border-gray-800 bg-gray-900/60 p-8 text-center"
      >
        <h3 className="text-2xl font-bold">Want the deeper version?</h3>
        <p className="mt-2 text-gray-400">
          Happy to walk through the architecture, the numbers, and how it would map to your team.
        </p>
        <a
          href="mailto:chaffinc09@icloud.com?subject=Let%27s%20talk"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-gray-950 transition-colors hover:bg-emerald-400"
        >
          Book a call
          <ArrowRight className="h-4 w-4" />
        </a>
      </motion.section>
    </main>
  );
}
