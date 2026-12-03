import React from "react";
import { Link } from "react-router-dom";
import { PageHero } from "@/components/PageHero";
import { POLICIES, POLICY_UPDATED } from "@/data/policies";

// One page per policy; the text lives in data/policies.js so the static HTML written at
// build time (scripts/prerender-seo.mjs) always matches what visitors see here.
export default function Policy({ path }) {
  const policy = POLICIES.find((p) => p.path === path);
  return (
    <>
      <PageHero eyebrow="/// Policies" title={policy.title} desc={`Last updated: ${POLICY_UPDATED}`} />
      <section data-testid={`policy-${path.slice(1)}`} className="bg-white dark:bg-[#0B0F19] text-slate-700 dark:text-slate-300">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <p className="text-lg leading-relaxed">{policy.intro}</p>
          {policy.sections.map((s) => (
            <div key={s.h} className="mt-10">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">{s.h}</h2>
              {(s.p || []).map((t) => <p key={t} className="mt-3 leading-relaxed">{t}</p>)}
              {s.list && <ul className="mt-3 list-disc pl-5 space-y-2 leading-relaxed">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </div>
          ))}
          <nav aria-label="Other policies" className="mt-12 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {POLICIES.filter((p) => p.path !== path).map((p) => <Link key={p.path} to={p.path} className="text-[#2563EB] hover:underline">{p.label}</Link>)}
            <Link to="/contact" className="text-[#2563EB] hover:underline">Contact Us</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
