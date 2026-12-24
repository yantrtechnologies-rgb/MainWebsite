import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { useEnquiry } from "@/context/contexts";
import { COMPANY } from "@/data/siteData";
import { LANDING_PAGES, linkLabel } from "@/data/landingPages";

// One course or service page. The text lives in data/landingPages.js.
export default function Landing({ path }) {
  const page = LANDING_PAGES.find((p) => p.path === path);
  const { openEnquiry } = useEnquiry();
  const enquire = () => openEnquiry(...page.enquiry);
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.h1}
        desc={page.intro}
      >
        <div className="flex flex-wrap gap-3 mt-8">
          <Button data-testid="landing-cta" onClick={enquire} className="bg-[#84CC16] text-[#0B0F19] hover:bg-white font-semibold rounded-full h-12 px-7">{page.cta} <ArrowRight className="w-5 h-5 ml-1" /></Button>
          <a href={`tel:+91${COMPANY.phone}`} data-testid="landing-call" className="inline-flex items-center gap-2 border border-white/25 text-white hover:bg-white/10 rounded-full h-12 px-7 text-sm font-medium"><Phone className="w-4 h-4" /> Call {COMPANY.phone}</a>
        </div>
      </PageHero>

      <section data-testid={`landing-${path.slice(1)}`} className="bg-white text-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
            <Link to="/" className="hover:text-[#2563EB]">Home</Link>
            <ChevronRight className="w-4 h-4" aria-hidden />
            <Link to={page.parent.path} className="hover:text-[#2563EB]">{page.parent.label}</Link>
            <ChevronRight className="w-4 h-4" aria-hidden />
            <span aria-current="page" className="text-slate-700">{page.label}</span>
          </nav>

          <div className="mt-10 grid lg:grid-cols-[minmax(0,1fr)_320px] gap-12 items-start">
            <div>
              {page.sections.map((s, i) => (
                <div key={s.h} className={i ? "mt-12" : ""}>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">{s.h}</h2>
                  {(s.p || []).map((t) => <p key={t} className="mt-4 leading-relaxed max-w-prose">{t}</p>)}
                  {s.list && (
                    <ul className="mt-5 space-y-3 max-w-prose">
                      {s.list.map((t) => <li key={t} className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#84CC16]" aria-hidden /> <span>{t}</span></li>)}
                    </ul>
                  )}
                </div>
              ))}

              <h2 className="mt-14 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">Common questions</h2>
              <div className="mt-2 divide-y divide-slate-200 max-w-prose">
                {page.faqs.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="font-display text-lg font-bold text-slate-900">{f.q}</h3>
                    <p className="mt-2 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6">
              <dl className="space-y-4">
                {page.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-slate-500">{k}</dt>
                    <dd className="font-semibold text-slate-900">{v}</dd>
                  </div>
                ))}
              </dl>
              <Button data-testid="landing-side-cta" onClick={enquire} className="mt-6 w-full bg-[#0B0F19] hover:bg-[#2563EB] text-white rounded-lg">{page.cta}</Button>
              <p className="mt-8 text-sm text-slate-500">See also</p>
              <ul className="mt-2 space-y-2">
                {page.related.map((to) => <li key={to}><Link to={to} className="text-[#2563EB] hover:underline">{linkLabel(to)}</Link></li>)}
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
