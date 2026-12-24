import React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { useEnquiry } from "@/context/contexts";
import { PRODUCTS, PRODUCTS_PAGE } from "@/data/products";

const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const ProductSection = ({ p, i }) => (
  <section id={p.id} data-testid={`product-section-${p.id}`} className={`scroll-mt-16 py-16 lg:py-24 ${i % 2 ? "bg-[#FAFAFA]" : "bg-white"}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10 lg:gap-14">
      <div className="lg:col-span-2">
        <Reveal>
          <div className="flex items-center gap-4">
            <img src={p.icon} alt={`${p.name} logo`} width="56" height="56" className="w-14 h-14 rounded-2xl" />
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">{p.name}</h2>
              <p className="text-sm font-semibold text-slate-500">{p.kind}</p>
            </div>
          </div>
          <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-7">{p.headline}</p>
          <p className="text-slate-600 mt-3 leading-relaxed max-w-2xl">{p.text}</p>
        </Reveal>
        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-6 mt-9">
          {p.features.map(([name, desc]) => (
            <li key={name} className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#65A30D]" />
              <div>
                <h3 className="font-semibold text-slate-900">{name}</h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="self-start rounded-3xl bg-[#0B0F19] text-white p-8 lg:mt-2 border-t-4" style={{ borderTopColor: p.accent }}>
        <p className="font-display text-xl font-extrabold">{p.price}</p>
        <p className="text-slate-300 mt-1">{p.priceNote}</p>
        <p className="text-sm font-semibold text-slate-400 mt-6">Made for</p>
        <p className="text-slate-200 mt-1">{p.audience}</p>
        <Button asChild className="mt-7 w-full bg-[#84CC16] text-[#0B0F19] hover:bg-white rounded-full h-11 font-semibold">
          <a href={p.url} target="_blank" rel="noopener" data-testid={`product-visit-${p.id}`}>{p.cta} <ArrowUpRight className="w-4 h-4 ml-1" /></a>
        </Button>
        <a href={p.plansUrl} target="_blank" rel="noopener" data-testid={`product-plans-${p.id}`} className="block text-center text-sm text-slate-300 hover:text-white underline underline-offset-4 mt-4">See {p.name} plans</a>
      </aside>
    </div>
  </section>
);

export default function Products() {
  const { openEnquiry } = useEnquiry();
  return (
    <>
      <PageHero eyebrow="/// Our Products" title={PRODUCTS_PAGE.h1} desc={PRODUCTS_PAGE.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          {PRODUCTS.map((p) => (
            <button key={p.id} type="button" onClick={() => jump(p.id)} data-testid={`product-jump-${p.id}`} className="flex items-center gap-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 pl-2 pr-5 h-12 font-semibold transition-colors">
              <img src={p.icon} alt="" width="32" height="32" className="w-8 h-8 rounded-full" /> {p.name}
            </button>
          ))}
        </div>
      </PageHero>
      {PRODUCTS.map((p, i) => <ProductSection key={p.id} p={p} i={i} />)}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">Not sure which plan you need?</h2>
          <p className="text-slate-600 mt-3">Tell us about your team or your gym and we'll help you choose and get started.</p>
          <Button data-testid="products-enquire" onClick={() => openEnquiry("general")} className="mt-7 bg-[#0B0F19] hover:bg-[#2563EB] text-white rounded-full h-12 px-8 font-semibold">Talk to our team</Button>
        </div>
      </section>
    </>
  );
}
