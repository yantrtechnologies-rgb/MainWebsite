import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { POLICIES } from "@/data/policies";
import { LANDING_PAGES } from "@/data/landingPages";
import { PRODUCTS_PAGE } from "@/data/products";

const SITE = "https://www.xolnet.in";
const BRAND = "XOLNET Technologies Private Limited";

// Per-page title + description. Every title carries the brand so Google
// learns "Xolnet" is a real name, not a misspelling.
const PAGES = {
  "/": {
    title: "Xolnet – Digital Marketing, Websites & IT Training, Sambalpur",
    description: "XOLNET Technologies (Xolnet), Sambalpur, Odisha: digital marketing, website development, IT products and AI & computer training courses.",
  },
  "/digital-marketing": {
    title: `Digital Marketing Agency in Sambalpur | Xolnet`,
    description: "SEO, social media, performance ads, branding and website development by XOLNET Technologies, Sambalpur, Odisha.",
  },
  "/website-development": {
    title: `Website Design & Development in Sambalpur | Xolnet`,
    description: "Mobile-friendly business websites, landing pages and redesigns by XOLNET Technologies, Sambalpur — built and set up to be found on Google.",
  },
  "/it-products": {
    title: `Computers & IT Products in Sambalpur | Xolnet`,
    description: "Buy laptops, desktops, monitors, networking and IT accessories from XOLNET Technologies Private Limited, Sambalpur.",
  },
  "/it-training": {
    title: `IT Training Courses in Sambalpur | Xolnet Academy`,
    description: "IT courses in Sambalpur: Full Stack, Python, Java, CCNA, Cyber Security, AI, databases, ITIL and digital marketing at XOLNET Academy.",
  },
  "/work": {
    title: `Our Work – Websites & Marketing Projects | Xolnet`,
    description: "Client projects by XOLNET Technologies, Sambalpur: websites, branding and digital marketing for businesses across Odisha.",
  },
  "/about": {
    title: `About Xolnet | XOLNET Technologies, Sambalpur`,
    description: "Xolnet is XOLNET Technologies Private Limited, a Sambalpur, Odisha company for digital marketing, website development, IT products and IT training.",
  },
  "/contact": {
    title: `Contact Xolnet | Phone, Email & Address in Sambalpur`,
    description: "Contact Xolnet (XOLNET Technologies Private Limited): info@xolnet.in, +91 9692791725, Pragati Vihar, Ainthapali, Sambalpur, Odisha 768004.",
  },
};

PAGES[PRODUCTS_PAGE.path] = { title: PRODUCTS_PAGE.title, description: PRODUCTS_PAGE.description };
for (const p of LANDING_PAGES) PAGES[p.path] = { title: p.title, description: p.description };
for (const p of POLICIES) PAGES[p.path] = { title: `${p.title} | Xolnet`, description: p.description };

const setMeta = (selector, attr, key, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(selector.startsWith("link") ? "href" : "content", value);
};

export const Seo = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.toLowerCase().replace(/\/$/, "") || "/";
    const page = PAGES[path];
    const isPrivate = path.startsWith("/admin") || path.startsWith("/login");
    const url = `${SITE}${path === "/" ? "/" : path}`;

    document.title = page ? page.title : `${BRAND} | Xolnet`;
    if (page) {
      setMeta('meta[name="description"]', "name", "description", page.description);
      setMeta('meta[property="og:title"]', "property", "og:title", page.title);
      setMeta('meta[property="og:description"]', "property", "og:description", page.description);
    }
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('link[rel="canonical"]', "rel", "canonical", url);
    setMeta('meta[name="robots"]', "name", "robots", isPrivate || !page ? "noindex, nofollow" : "index, follow");
  }, [pathname]);
  return null;
};
