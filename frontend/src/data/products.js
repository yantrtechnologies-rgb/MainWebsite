// XOLNET's own software products. Used by the Products page, Seo.jsx and
// scripts/prerender-seo.mjs. Facts and prices come from each product's own site:
// when a plan or feature changes there, change it here too.
export const PRODUCTS_PAGE = {
  path: "/products",
  title: "Superstar & Bodybuilder – Software by Xolnet",
  description: "Software made by Xolnet: Superstar, a social media scheduler for teams and agencies, and Bodybuilder, gym management software for gyms in India.",
  h1: "Software products made by Xolnet",
  intro: "Two products we design, build and run ourselves: Superstar plans and publishes your social media, and Bodybuilder runs the front desk of your gym.",
};

export const PRODUCTS = [
  {
    id: "superstar",
    name: "Superstar",
    kind: "Social media scheduler",
    category: "BusinessApplication",
    icon: "/superstar-icon.png",
    accent: "#7C3AED",
    url: "https://superstar.xolnet.in/",
    plansUrl: "https://superstar.xolnet.in/pricing",
    cta: "Visit Superstar",
    headline: "Plan, approve and publish every social post from one calendar.",
    text: "Superstar brings your channels, your team and your clients into one workspace. Draft posts with AI, collect approvals, then schedule them to Facebook, Instagram, LinkedIn, YouTube, X, Telegram and Discord.",
    features: [
      ["One shared calendar", "Week and month views, client groups and posting slots for every channel."],
      ["AI Studio", "Write captions, adapt them for each network and create images."],
      ["Client approvals", "Send a review link, collect comments and get sign-off before a post goes out."],
      ["Client connect links", "Clients connect their own accounts, with no password sharing."],
      ["Reels and Stories", "Publish Facebook and Instagram Reels, Stories and carousels."],
      ["Roles and analytics", "Give each team member the right access and see how posts perform."],
    ],
    audience: "Creators, marketing teams and agencies",
    price: "Free plan available",
    priceNote: "Paid plans from ₹1,000 a month + GST",
    offer: { low: "0", currency: "INR" },
  },
  {
    id: "bodybuilder",
    name: "Bodybuilder",
    kind: "Gym management software",
    category: "BusinessApplication",
    icon: "/bodybuilder-icon.svg",
    accent: "#B45309",
    url: "https://bodybuilder.xolnet.in/",
    plansUrl: "https://bodybuilder.xolnet.in/#plans",
    cta: "Visit Bodybuilder",
    headline: "Run the gym, not the paperwork.",
    text: "Bodybuilder gives your gym its own branded workspace for memberships, invoices, check-ins, leads and member progress. It works on phone, tablet and desktop, and can be installed as an app.",
    features: [
      ["Members in one place", "Searchable profiles with automatic member IDs. Import your list from a spreadsheet."],
      ["Renewals and billing", "See who expires this week, renew quickly and send invoices, receipts and reminders."],
      ["Fast check-ins", "Scan a membership card, or let members scan your entrance QR code."],
      ["Leads to members", "Follow up every enquiry on a pipeline board and convert it in one tap."],
      ["Progress tracking", "Weigh-ins, BMI and daily logs, with workouts published to members."],
      ["Member portal", "Members see their check-ins, progress, workouts and membership status."],
    ],
    audience: "Gym owners, front-desk staff and gym members",
    price: "7-day free trial, no card needed",
    priceNote: "Plans from ₹1,500 a month",
    offer: { low: "1500", currency: "INR" },
  },
];
