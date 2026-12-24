// Post-build step: write one static HTML file per public page (build/about.html, ...)
// with its own <title>, description, canonical and readable fallback text, so
// crawlers that do not run JavaScript (Bing, ChatGPT, link previews) see real,
// page-specific content. React replaces the fallback text when it loads.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { POLICIES, POLICY_UPDATED } from "../src/data/policies.js";
import { LANDING_PAGES, landingPathFor, linkLabel } from "../src/data/landingPages.js";
import { PRODUCTS, PRODUCTS_PAGE } from "../src/data/products.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const buildDir = path.resolve(here, "../build");
const template = fs.readFileSync(path.join(buildDir, "index.html"), "utf8");

const SITE = "https://www.xolnet.in";
const BRAND = "XOLNET Technologies Private Limited";
const CONTACT = `<p>Contact ${BRAND}: <a href="mailto:info@xolnet.in">info@xolnet.in</a> · <a href="tel:+919692791725">+91 9692791725</a> · C/o Deenabandhu Patel, Pragati Vihar, Ainthapali, Sambalpur, Odisha 768004, India. Open Monday to Saturday, 9:30 am to 6:30 pm. <a href="https://g.page/r/CcXo8lTM8JOuEBM/review">Review us on Google</a>.</p>`;
const SOCIAL = `<p>Follow XOLNET Technologies: <a href="https://www.linkedin.com/company/xolnet-technologies-pvt-ltd/" rel="me">LinkedIn</a> · <a href="https://x.com/xolnettech" rel="me">X (Twitter)</a> · <a href="https://www.instagram.com/xolnettechnologies/" rel="me">Instagram</a> · <a href="https://www.facebook.com/profile.php?id=61595691696048" rel="me">Facebook</a></p>`;
const NAV = `<nav><a href="/">Home</a> · <a href="/digital-marketing">Digital Marketing</a> · <a href="/website-development">Web Development</a> · <a href="/it-products">IT Products</a> · <a href="/it-training">IT Training</a> · <a href="/products">Products</a> · <a href="/work">Our Work</a> · <a href="/about">About XOLNET</a> · <a href="/contact">Contact</a></nav>`;
const POLICY_NAV = `<p>${POLICIES.map((p) => `<a href="${p.path}">${p.label}</a>`).join(" · ")} · <a href="/contact">Contact Us</a></p>`;

const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

const PAGES = [
  {
    path: "/",
    file: "index.html",
    title: "Xolnet – Digital Marketing, Websites & IT Training, Sambalpur",
    description: "XOLNET Technologies (Xolnet), Sambalpur, Odisha: digital marketing, website development, IT products and AI & computer training courses.",
    h1: "Transforming Brands, Equipping Teams & Educating Tech Leaders – XOLNET Technologies Private Limited",
    body: `<p>XOLNET Technologies Private Limited (Xolnet) helps businesses in Sambalpur, Bhubaneswar and across Odisha with digital marketing, website development and IT hardware, and trains students and professionals in AI, programming and computer skills.</p>
<h2>Digital marketing</h2>${list(["Search engine optimisation (SEO)", "Social media marketing", "Performance marketing on Google and Meta", "Brand strategy and identity", "Creative and video production", "Website design and development", "Content, email and marketing automation", "Analytics and conversion optimisation", "Influencer marketing"])}
<h2>IT products and accessories</h2><p>Computers, laptops, components, networking, printing and accessories, with bulk and corporate procurement quotations.</p>
<h2>XOLNET Academy – IT training</h2><p>Job-ready IT courses in full stack development, Python, Java, networking (CCNA), cyber security, artificial intelligence, databases, ITIL and digital marketing, with hands-on projects, mentorship and online or classroom batches.</p>`,
  },
  {
    path: "/digital-marketing",
    title: `Digital Marketing Agency in Sambalpur | Xolnet`,
    description: "SEO, social media, performance ads, branding and website development by XOLNET Technologies, Sambalpur, Odisha.",
    h1: "Digital Marketing Agency in Sambalpur – XOLNET Technologies",
    body: `<p>Creative storytelling, performance marketing and data-driven strategy that turns attention into revenue. Xolnet builds digital marketing packages around your goals.</p>
<h2>Services</h2>${list(["Search Engine Optimization – technical SEO, content and authority building", "Social Media Marketing – always-on content that builds communities", "Performance Marketing – paid media across Google, Meta and beyond", "Brand Strategy & Identity – positioning, messaging and visual systems", "Creative & Video Production – reels, ads and brand films", "Website Design & Development – fast, conversion-first websites", "Content Marketing", "Email & Marketing Automation", "Analytics & CRO", "Influencer Marketing – find creators who fit your audience"])}
<p>Request a tailored marketing proposal: tell us your goals and budget and we will come back with a concrete plan.</p>`,
  },
  {
    path: "/website-development",
    title: `Website Design & Development in Sambalpur | Xolnet`,
    description: "Mobile-friendly business websites, landing pages and redesigns by XOLNET Technologies, Sambalpur — built and set up to be found on Google.",
    h1: "Website Design & Development in Sambalpur – XOLNET Technologies",
    body: `<p>Fast, mobile-friendly websites and landing pages for businesses in Sambalpur and across Odisha — designed, built and set up to be found on Google.</p>
<h2>What we build</h2>${list(["Business websites", "Landing pages for a single service, offer or ad campaign", "Website redesigns"])}
<h2>What's included</h2>${list(["Mobile-friendly design for phones, tablets and desktops", "Search-ready setup: page titles, descriptions, sitemap and Google Search Console", "Enquiry forms, click-to-call and WhatsApp buttons", "Links to your Google Business Profile and social media pages", "Help with your domain name and hosting setup"])}
<h2>Recent work</h2><p>Nigam's Turf — website designed and built by XOLNET Technologies.</p>
<p>Get a website quote: tell us about your business and we will send a clear quote and timeline. See also our <a href="/digital-marketing">digital marketing services</a>.</p>`,
  },
  {
    path: "/it-products",
    title: `Computers & IT Products in Sambalpur | Xolnet`,
    description: "Buy laptops, desktops, monitors, networking and IT accessories from XOLNET Technologies Private Limited, Sambalpur.",
    h1: "IT Products & Accessories in Sambalpur – XOLNET Technologies",
    body: `<p>Computers, laptops, components, networking, printing and accessories — tell us what you need and we will send the best quote.</p>${list(["Laptops", "Desktops and workstations", "Monitors", "Networking", "Storage", "Printers", "Computer accessories"])}
<h2>Bulk & corporate procurement</h2><p>Kitting out an office, lab or team? Send us your list and we will prepare a competitive quotation by phone or email.</p>`,
  },
  {
    path: "/it-training",
    title: `IT Training Courses in Sambalpur | Xolnet Academy`,
    description: "IT courses in Sambalpur: Full Stack, Python, Java, CCNA, Cyber Security, AI, databases, ITIL and digital marketing at XOLNET Academy.",
    h1: "IT & AI Training Courses in Sambalpur – XOLNET Academy",
    body: `<p>Learn today, build tomorrow. Job-ready IT courses with hands-on projects, mentorship from industry experts and flexible online and classroom batches.</p>${list(["Full Stack Development", "Python Programming", "Core & Advanced Java", "Networking (CCNA)", "Cyber Security", "Artificial Intelligence", "Database Management", "ITIL Foundation", "Digital Marketing"])}
<p>Corporate training: custom cohorts, on-site or instructor-led online. Book a free counselling session to pick the right track.</p>`,
  },
  {
    ...PRODUCTS_PAGE,
    body: `<p>${PRODUCTS_PAGE.intro}</p>${PRODUCTS.map((p) => `
<h2>${p.name} – ${p.kind}</h2><p>${p.headline} ${p.text}</p>${list(p.features.map(([name, desc]) => `${name}: ${desc}`))}<p>Made for: ${p.audience}. ${p.price}. ${p.priceNote}. <a href="${p.url}">${p.cta}</a> · <a href="${p.plansUrl}">See ${p.name} plans</a></p>`).join("")}`,
  },
  {
    path: "/work",
    title: `Our Work – Websites & Marketing Projects | Xolnet`,
    description: "Client projects by XOLNET Technologies, Sambalpur: websites, branding and digital marketing for businesses across Odisha.",
    h1: "Our Work – Projects by XOLNET Technologies",
    body: `<p>We are documenting our client projects in digital marketing, IT supply and training. Until the case studies are published, we are happy to share references and examples relevant to your business.</p>
<h2>Recent website</h2><p>Nigam's Turf — website designed and built by XOLNET Technologies. See our <a href="/website-development">website development</a> and <a href="/digital-marketing">digital marketing</a> services.</p>`,
  },
  {
    path: "/about",
    title: `About Xolnet | XOLNET Technologies, Sambalpur`,
    description: "Xolnet is XOLNET Technologies Private Limited, a Sambalpur, Odisha company for digital marketing, website development, IT products and IT training.",
    h1: `About ${BRAND}`,
    body: `<p>${BRAND} (Xolnet) unites a creative digital agency, an enterprise IT store and a hands-on technology academy into one dependable partner — creativity, hardware and talent under one roof.</p>
<h2>Xolnet at a glance</h2>${list([
      "Name: Xolnet — written XOLNET, spelled X-O-L-N-E-T",
      `Legal name: ${BRAND}`,
      "Company ID (CIN): U62090OD2026PTC056154",
      "Incorporated: 10 November 2026, India",
      "Based in: C/o Deenabandhu Patel, Pragati Vihar, Ainthapali, Sambalpur, Odisha 768004, India",
      "What we do: digital marketing, website development, IT products and IT training (XOLNET Academy)",
      "Website: www.xolnet.in",
    ])}
<h2>Questions about the name</h2>
<h3>What is Xolnet?</h3><p>Xolnet is the short name of ${BRAND}, a company in Sambalpur, Odisha. It runs a digital marketing agency, an IT products store and an IT training academy called XOLNET Academy.</p>
<h3>Is Xolnet the same as XOLNET Technologies?</h3><p>Yes. Xolnet, XOLNET and XOLNET Technologies all refer to ${BRAND}. The official website is www.xolnet.in.</p>
<h3>Where is Xolnet located?</h3><p>Our office is at C/o Deenabandhu Patel, Pragati Vihar, Ainthapali, Sambalpur, Odisha 768004. We work with businesses and students in Sambalpur, Bhubaneswar and across Odisha.</p>
<p>Find Xolnet on <a href="https://maps.google.com/?cid=12579662944565127365">Google Maps</a>.</p>`,
  },
  {
    path: "/contact",
    title: `Contact Xolnet | Phone, Email & Address in Sambalpur`,
    description: "Contact Xolnet (XOLNET Technologies Private Limited): info@xolnet.in, +91 9692791725, Pragati Vihar, Ainthapali, Sambalpur, Odisha 768004.",
    h1: `Contact ${BRAND}`,
    body: `<p>Pick an enquiry type and tell us what you need — the right specialist will get back to you.</p>
<h2>Visiting Xolnet in Sambalpur</h2><p>${BRAND} (Xolnet) is at C/o Deenabandhu Patel, Pragati Vihar, Ainthapali, Sambalpur, Odisha 768004, India. The office is open Monday to Saturday, 9:30 am to 6:30 pm. Call <a href="tel:+919692791725">+91 9692791725</a> or email <a href="mailto:info@xolnet.in">info@xolnet.in</a> before you visit and we will make sure the right person is available. <a href="https://maps.google.com/?cid=12579662944565127365">Open Xolnet on Google Maps</a>.</p>
<h2>Which enquiry should I choose?</h2>${list([
      "Digital Marketing or Website Development: SEO, social media, ads, branding or a new website.",
      "IT Product Sales: laptops, desktops, accessories or a bulk quotation for your office.",
      "IT Training or Corporate Training: courses at XOLNET Academy for yourself or your team.",
    ])}`,
  },
];

const text = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const pageLink = (p) => `<a href="${p.path}">${text(p.label)}</a>`;

// Link the overview pages to their course and service pages.
const pagesUnder = (parent) => LANDING_PAGES.filter((p) => p.parent.path === parent);
for (const parent of new Set(LANDING_PAGES.map((p) => p.parent.path))) {
  const page = PAGES.find((p) => p.path === parent);
  page.body += `\n<h2>${parent === "/it-training" ? "Course details" : "More details"}</h2>${list(pagesUnder(parent).map(pageLink))}`;
}

// Course and service pages: the same text the React page shows (src/data/landingPages.js).
for (const p of LANDING_PAGES) {
  PAGES.push({
    path: p.path,
    title: p.title,
    description: p.description,
    h1: text(p.h1),
    body: `<p><a href="/">Home</a> › <a href="${p.parent.path}">${text(p.parent.label)}</a> › ${text(p.label)}</p><p>${text(p.intro)}</p>${list(p.facts.map(([k, v]) => `${text(k)}: ${text(v)}`))}${p.sections.map((s) => `<h2>${text(s.h)}</h2>${(s.p || []).map((t) => `<p>${text(t)}</p>`).join("")}${s.list ? list(s.list.map(text)) : ""}`).join("")}<h2>Common questions</h2>${p.faqs.map((f) => `<h3>${text(f.q)}</h3><p>${text(f.a)}</p>`).join("")}<p>See also: ${p.related.map((to) => `<a href="${to}">${text(linkLabel(to))}</a>`).join(" · ")}</p>`,
  });
}

// Policy pages: the same text the React page shows (src/data/policies.js).
for (const p of POLICIES) {
  PAGES.push({
    path: p.path,
    title: `${p.title} | Xolnet`,
    description: p.description,
    h1: `${p.title} – ${BRAND}`,
    body: `<p>Last updated: ${POLICY_UPDATED}</p><p>${text(p.intro)}</p>${p.sections.map((s) => `<h2>${text(s.h)}</h2>${(s.p || []).map((t) => `<p>${text(t)}</p>`).join("")}${s.list ? list(s.list.map(text)) : ""}`).join("")}`,
  });
}

// Page-specific JSON-LD, added next to the site-wide Organization / ProfessionalService / WebSite block.
// The @id values point back to the nodes in index.html.
const AREA = [{ "@type": "City", name: "Sambalpur" }, { "@type": "City", name: "Bhubaneswar" }, { "@type": "State", name: "Odisha" }];
const ADDRESS = { "@type": "PostalAddress", streetAddress: "C/o Deenabandhu Patel, Pragati Vihar, Ainthapali", addressLocality: "Sambalpur", addressRegion: "Odisha", postalCode: "768004", addressCountry: "IN" };
const breadcrumb = (page, name) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name, item: `${SITE}${page}` },
  ],
});
const service = (page, name, description, items) => ({
  "@type": "Service",
  "@id": `${SITE}${page}#service`,
  name: `${name} in Sambalpur`,
  serviceType: name,
  description,
  url: `${SITE}${page}`,
  provider: { "@id": `${SITE}/#localbusiness` },
  areaServed: AREA,
  hasOfferCatalog: { "@type": "OfferCatalog", name, itemListElement: items.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i } })) },
});
const webPage = (page, type, name) => ({ "@type": type, "@id": `${SITE}${page}#webpage`, url: `${SITE}${page}`, name, isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#organization` } });
const ACADEMY = `${SITE}/it-training#academy`;
const COURSES = [
  ["Full Stack Development", "Front-end and back-end web development with hands-on projects."],
  ["Python Programming", "Python from the basics to real-world projects."],
  ["Core & Advanced Java", "Java programming from core concepts to advanced topics."],
  ["Networking (CCNA)", "Cisco CCNA networking fundamentals with labs."],
  ["Cyber Security", "Security fundamentals, ethical hacking and defence."],
  ["Artificial Intelligence", "Practical AI and machine learning skills."],
  ["Database Management", "SQL, database design and administration."],
  ["ITIL Foundation", "IT service management with the ITIL framework."],
  ["Digital Marketing", "SEO, social media and performance marketing."],
];
const SCHEMA = {
  "/digital-marketing": [
    service("/digital-marketing", "Digital Marketing", "SEO, social media marketing, Google and Meta ads, branding, video and influencer marketing for businesses in Sambalpur and Odisha.",
      ["Search engine optimisation (SEO)", "Social media marketing", "Performance marketing on Google and Meta", "Brand strategy and identity", "Creative and video production", "Content, email and marketing automation", "Analytics and conversion optimisation", "Influencer marketing"]),
    breadcrumb("/digital-marketing", "Digital Marketing"),
  ],
  "/website-development": [
    service("/website-development", "Website Design & Development", "Mobile-friendly business websites, landing pages and redesigns, built and set up to be found on Google.",
      ["Business websites", "Landing pages", "Website redesigns"]),
    breadcrumb("/website-development", "Website Development"),
  ],
  "/it-products": [
    service("/it-products", "IT Products & Accessories", "Laptops, desktops, monitors, networking, storage, printers and accessories, with bulk and corporate procurement.",
      ["Laptops", "Desktops and workstations", "Monitors", "Networking", "Storage", "Printers", "Computer accessories", "Bulk and corporate procurement"]),
    breadcrumb("/it-products", "IT Products"),
  ],
  "/it-training": [
    { "@type": "EducationalOrganization", "@id": ACADEMY, name: "XOLNET Academy", url: `${SITE}/it-training`, parentOrganization: { "@id": `${SITE}/#organization` }, address: ADDRESS },
    {
      "@type": "ItemList",
      name: "IT training courses at XOLNET Academy, Sambalpur",
      itemListElement: COURSES.map(([name, description], i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Course", name, description, url: `${SITE}${landingPathFor("course", name)}`, provider: { "@id": ACADEMY } } })),
    },
    breadcrumb("/it-training", "IT Training"),
  ],
  "/products": [
    ...PRODUCTS.map((p) => ({
      "@type": "SoftwareApplication", "@id": `${SITE}/products#${p.id}`, name: p.name, description: p.text, url: p.url,
      applicationCategory: p.category, operatingSystem: "Web", featureList: p.features.map(([name]) => name),
      offers: { "@type": "Offer", price: p.offer.low, priceCurrency: p.offer.currency, url: p.plansUrl },
      publisher: { "@id": `${SITE}/#organization` },
    })),
    breadcrumb("/products", "Products"),
  ],
  "/work": [webPage("/work", "CollectionPage", "Our Work | XOLNET Technologies"), breadcrumb("/work", "Our Work")],
  "/about": [webPage("/about", "AboutPage", "About XOLNET Technologies"), breadcrumb("/about", "About")],
  "/contact": [webPage("/contact", "ContactPage", "Contact XOLNET Technologies"), breadcrumb("/contact", "Contact")],
};
for (const p of LANDING_PAGES) {
  SCHEMA[p.path] = [
    p.type === "course"
      ? {
          "@type": "Course", "@id": `${SITE}${p.path}#course`, name: p.h1, description: p.description, url: `${SITE}${p.path}`,
          educationalLevel: p.level, teaches: p.topics, inLanguage: "en",
          provider: { "@type": "EducationalOrganization", "@id": ACADEMY, name: "XOLNET Academy", url: `${SITE}/it-training`, address: ADDRESS },
        }
      : {
          "@type": "Service", "@id": `${SITE}${p.path}#service`, name: p.h1, serviceType: p.label, description: p.description,
          url: `${SITE}${p.path}`, provider: { "@id": `${SITE}/#localbusiness` }, areaServed: AREA,
        },
    {
      "@type": "BreadcrumbList",
      itemListElement: [["Home", "/"], [p.parent.label, p.parent.path], [p.label, p.path]]
        .map(([name, to], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${to}` })),
    },
  ];
}
const schemaTag = (graph) =>
  `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>\n    </head>`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const replaceOnce = (html, re, value, label) => {
  if (!re.test(html)) throw new Error(`prerender-seo: could not find ${label} in build/index.html`);
  return html.replace(re, value);
};

for (const page of PAGES) {
  const url = `${SITE}${page.path}`;
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`, "<title>");
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(page.description)}" />`, "meta description");
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, "canonical");
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(page.title)}" />`, "og:title");
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(page.description)}" />`, "og:description");
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, "og:url");
  html = replaceOnce(
    html,
    // The fallback holds no nested <div>, so its closing tag is the first </div> followed by a script or </body>.
    /<div id="root">[\s\S]*?<\/div>(\s*(?:<script|<\/body>))/,
    `<div id="root">\n<section class="static-copy">\n<header><h1>${page.h1}</h1></header>\n${NAV}\n<main>${page.body}</main>\n<footer>${CONTACT}${SOCIAL}${POLICY_NAV}<p>© ${new Date().getFullYear()} ${BRAND}. All rights reserved.</p></footer>\n</section>\n</div>$1`,
    "#root fallback"
  );
  if (SCHEMA[page.path]) html = replaceOnce(html, /<\/head>/, schemaTag(SCHEMA[page.path]), "</head>");
  const file = page.file || `${page.path.slice(1)}.html`;
  fs.writeFileSync(path.join(buildDir, file), html);
  console.log(`prerender-seo: wrote ${file}`);
}

// The sitemap is a hand-kept file (public/sitemap.xml): stop the build if it and the pages disagree.
{
  const inSitemap = [...fs.readFileSync(path.join(buildDir, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
  const written = PAGES.map((p) => `${SITE}${p.path}`).sort();
  const diff = [...written.filter((u) => !inSitemap.includes(u)), ...inSitemap.filter((u) => !written.includes(u))];
  if (diff.length) throw new Error(`prerender-seo: sitemap.xml and the pages differ: ${diff.join(", ")}`);
}

// 404 page for unknown URLs (vercel.json routes only the real pages to the app). It still
// loads the app, so visitors get the normal header and links, but search engines get a real
// 404 status and a noindex tag instead of a copy of the homepage.
{
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>Page not found | ${BRAND}</title>`, "<title>");
  html = replaceOnce(html, /<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="noindex, follow" />`, "meta robots");
  html = replaceOnce(html, /\s*<link rel="canonical" href="[^"]*" \/>/, "", "canonical");
  html = replaceOnce(
    html,
    /<div id="root">[\s\S]*?<\/div>(\s*(?:<script|<\/body>))/,
    `<div id="root">\n<section class="static-copy">\n<header><h1>Page not found</h1></header>\n${NAV}\n<main><p>This page does not exist. Use the links above, or go to the <a href="/">XOLNET Technologies homepage</a>.</p></main>\n<footer>${CONTACT}</footer>\n</section>\n</div>$1`,
    "#root fallback"
  );
  fs.writeFileSync(path.join(buildDir, "404.html"), html);
  console.log("prerender-seo: wrote 404.html");
}
