import React from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";
import { COMPANY } from "@/data/siteData";
import { POLICIES } from "@/data/policies";
import { LANDING_PAGES } from "@/data/landingPages";
import { PRODUCTS } from "@/data/products";

const COURSE_PAGES = LANDING_PAGES.filter((p) => p.type === "course");

const COLS = [
  { title: "Digital Marketing", to: "/digital-marketing", links: [{ label: "SEO Services", to: "/seo-services-sambalpur" }, { label: "Social Media", to: "/social-media-marketing-sambalpur" }, { label: "Google & Meta Ads", to: "/google-ads-meta-ads-sambalpur" }, "Branding", { label: "Web Development", to: "/website-development" }] },
  { title: "IT Products", to: "/it-products", links: [{ label: "Laptops & Desktops", to: "/laptops-desktops-sambalpur" }, "Monitors", "Printers", "Networking", "Accessories"] },
  { title: "Training Academy", to: "/it-training", links: COURSE_PAGES.map((p) => ({ label: p.label, to: p.path })) },
  { title: "Our Software", to: "/products", links: PRODUCTS.map((p) => p.name) },
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const Footer = () => {
  return (
    <footer data-testid="site-footer" className="relative bg-[#0B0F19] text-slate-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" data-testid="footer-brand-logo" className="flex items-center gap-2 mb-4">
              <img src="/xolnet-logo.png" alt="XOLNET Technologies logo" className="w-9 h-9 rounded-lg object-contain" />
              <span className="font-display font-extrabold text-xl text-white">XOLNET</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">{COMPANY.tagline}</p>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed mt-3">
              One ecosystem uniting creative digital marketing, enterprise IT hardware, and hands-on technology training.
            </p>
            <div className="flex gap-3 mt-6">
              {[["LinkedIn", Linkedin, COMPANY.social.linkedin], ["X (Twitter)", Twitter, COMPANY.social.x], ["Instagram", Instagram, COMPANY.social.instagram], ["Facebook", Facebook, COMPANY.social.facebook]].map(([name, Icon, href]) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer me" aria-label={`XOLNET Technologies on ${name}`} data-testid={`footer-social-${name.split(" ")[0].toLowerCase()}`} className="grid place-items-center w-9 h-9 rounded-md bg-white/5 hover:bg-[#84CC16] hover:text-[#0B0F19] transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <Link to={c.to} data-testid={`footer-col-${slug(c.title)}`} className="block font-semibold text-white text-sm mb-4 hover:text-[#84CC16] transition-colors">{c.title}</Link>
              <ul className="space-y-2.5">
                {c.links.map((item) => { const l = typeof item === "string" ? item : item.label; const to = typeof item === "string" ? c.to : item.to; return (
                  <li key={l}>
                    <Link to={to} data-testid={`footer-link-${slug(c.title)}-${slug(l)}`} className="text-sm text-slate-400 hover:text-[#84CC16] transition-colors">{l}</Link>
                  </li>
                ); })}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-sm text-slate-400">
          <a href={`mailto:${COMPANY.email}`} data-testid="footer-email" className="flex items-center gap-2 hover:text-white"><Mail className="w-4 h-4 text-[#2563EB]" /> {COMPANY.email}</a>
          <a href={COMPANY.reviewUrl} target="_blank" rel="noopener noreferrer" data-testid="footer-review" className="flex items-center gap-2 hover:text-white">★ Review us on Google</a>
          <a href={`tel:+91${COMPANY.phone}`} data-testid="footer-phone" className="flex items-center gap-2 hover:text-white"><Phone className="w-4 h-4 text-[#2563EB]" /> {COMPANY.phone}</a>
          <span data-testid="footer-address" className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#2563EB]" /> {COMPANY.address}</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-white/10">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} XOLNET Technologies Private Limited. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 text-xs text-slate-500">
            {[...POLICIES.map((p) => [p.label, p.path]), ["Contact Us", "/contact"]].map(([label, to]) => (
              <Link key={to} to={to} data-testid={`footer-policy-${slug(label)}`} className="hover:text-white transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none absolute -bottom-8 left-0 right-0 text-center font-display font-black text-white/[0.03] leading-none" style={{ fontSize: "min(26vw, 380px)" }}>
        XOLNET
      </div>
    </footer>
  );
};
