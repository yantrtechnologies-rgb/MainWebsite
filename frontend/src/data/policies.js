// The policy pages (terms, privacy, cancellation and refund, shipping and exchange).
// Plain data with no imports, so the same text is used by the React page (pages/Policy.jsx)
// and by the post-build step that writes the static HTML (scripts/prerender-seo.mjs).
// A section is { h: heading, p: [paragraphs], list: [bullet points] } — p and list are optional.

const LEGAL = "XOLNET Technologies Private Limited";
const ADDRESS = "C/o Deenabandhu Patel, Pragati Vihar, Ainthapali, Sambalpur, Odisha 768004, India";
const EMAIL = "info@xolnet.in";
const PHONE = "+91 9692791725";
const CONTACT_LINE = `Email ${EMAIL} or call ${PHONE} (Monday to Saturday, 9:30 am to 6:30 pm). Our address is ${LEGAL}, ${ADDRESS}.`;

export const POLICY_UPDATED = "3 December 2026";

export const POLICIES = [
  {
    path: "/terms-and-conditions",
    label: "Terms and Conditions",
    title: "Terms and Conditions",
    description: "The terms that apply when you use www.xolnet.in or buy services, software subscriptions, IT products or training from XOLNET Technologies Private Limited.",
    intro: `These terms apply when you use www.xolnet.in or buy from ${LEGAL} ("XOLNET", "we", "us"). By using the website or placing an order you agree to them.`,
    sections: [
      {
        h: "Who we are",
        p: [`${LEGAL} is a company registered in India (CIN U62090OD2026PTC056154) with its office at ${ADDRESS}.`],
      },
      {
        h: "What we sell",
        list: [
          "Digital marketing and website development services.",
          "Software subscriptions, including Bodybuilder (gym management software) and Superstar (social media management software).",
          "IT products and accessories such as laptops, desktops, monitors, networking equipment and printers.",
          "IT training courses at XOLNET Academy, for individuals and companies.",
        ],
      },
      {
        h: "Orders, quotations and prices",
        p: [
          "Prices are in Indian Rupees. Prices of software plans are shown before you pay. Services, IT products and training are sold on a written quotation or invoice, which states the price, taxes, what is included and how long the quotation is valid.",
          "An order is confirmed when we accept it in writing or receive the payment asked for in the quotation or invoice. We may decline an order, for example when a product is out of stock or a price was shown in error; any amount already paid for a declined order is refunded in full.",
        ],
      },
      {
        h: "Payments",
        p: [
          "Online payments are processed by Razorpay, our payment partner, using UPI, cards, net banking, EMI and the other methods Razorpay offers. We do not see or store your card number, UPI PIN or bank password.",
          "Software subscriptions are paid in advance for each month or year. If you switch on automatic payment (a mandate), the plan price is charged on each renewal date until you stop it. You can stop automatic payment at any time from the software's settings or by writing to us.",
          "If a payment fails or is reversed by the bank, the order or subscription it was for is treated as unpaid.",
        ],
      },
      {
        h: "Software subscriptions",
        list: [
          "Your subscription lets your business use the software for the period paid for, within the limits of the plan you chose.",
          "You are responsible for the people you give access to and for keeping passwords private.",
          "The information you enter remains yours. We use it only to provide the service, as described in our Privacy Policy.",
          "You must not misuse the software, try to break its security, resell it without our written agreement, or use it for anything unlawful.",
          "If a subscription is not renewed, the account becomes read-only after a short grace period. We do not delete your information because a subscription ended; ask us if you want an export or deletion.",
        ],
      },
      {
        h: "Services and training",
        p: [
          "The work to be done, the timeline and the payment schedule for marketing and website projects are set out in the proposal or quotation you accept. Results of marketing work (such as rankings, leads or sales) depend on many things outside our control and are not guaranteed unless we say so in writing.",
          "Course fees, batch dates and the mode of teaching (online or classroom) are confirmed at enrolment. We may reschedule a batch or change a trainer when needed and will tell you in advance.",
        ],
      },
      {
        h: "Cancellation, refunds, shipping and exchange",
        p: ["These are covered by our Cancellation and Refund policy and our Shipping and Exchange policy, which form part of these terms."],
      },
      {
        h: "Our content",
        p: ["The text, design, logos and software on this website and in our products belong to XOLNET or its licensors. You may not copy or reuse them without our written permission. Work we create for a client belongs to the client once it is paid for in full, unless the proposal says otherwise."],
      },
      {
        h: "Liability",
        p: ["We take care to provide our products and services properly. To the extent the law allows, we are not liable for indirect or consequential losses such as lost profit or lost data, and our total liability for any order is limited to the amount you paid us for that order. Nothing in these terms removes rights you have under Indian consumer law. IT products carry the manufacturer's warranty."],
      },
      {
        h: "Changes and governing law",
        p: [
          "We may update these terms. The version on this page on the day you place an order applies to that order.",
          "These terms are governed by the laws of India. The courts at Sambalpur, Odisha have jurisdiction over any dispute.",
        ],
      },
      { h: "Contact", p: [CONTACT_LINE] },
    ],
  },
  {
    path: "/privacy-policy",
    label: "Privacy Policy",
    title: "Privacy Policy",
    description: "What personal information XOLNET Technologies Private Limited collects, why, who it is shared with, and how to ask for a copy, a correction or deletion.",
    intro: `This policy explains what personal information ${LEGAL} ("XOLNET", "we") collects through www.xolnet.in and its products, and what we do with it.`,
    sections: [
      {
        h: "Information we collect",
        list: [
          "Enquiries: your name, email address, phone number, company name and the message you send through our forms, email, phone or WhatsApp.",
          "Orders and billing: your name, billing and delivery address, GSTIN if you give one, and what you bought.",
          "Payments: the amount, date, payment method and the payment reference from Razorpay. Card numbers, UPI PINs and bank passwords are entered on Razorpay's pages and never reach us.",
          "Software accounts: the login details of the people you add and the business information you enter into our software, for example a gym's member records in Bodybuilder.",
          "Training: your name, contact details, education details and course progress.",
          "Technical information: basic details such as IP address, browser type and pages visited, used to keep the website secure and working.",
        ],
      },
      {
        h: "How we use it",
        list: [
          "To reply to enquiries and send quotations.",
          "To deliver the products, services, software and training you ordered, and to provide support.",
          "To take payments, issue invoices and keep the accounts and tax records the law requires.",
          "To send service messages such as receipts, renewal reminders and important notices.",
          "To send marketing messages only where you have agreed; you can opt out at any time.",
          "To keep our website and software secure and to prevent fraud.",
        ],
      },
      {
        h: "Who we share it with",
        p: ["We do not sell personal information. We share it only as needed with:"],
        list: [
          "Razorpay, to process payments and refunds.",
          "Hosting, email and messaging providers who run our website, software and notifications on our behalf.",
          "Courier and logistics partners, to deliver IT products.",
          "Manufacturers or authorised service centres, when you make a warranty claim.",
          "Our accountants and advisers, and government authorities when the law requires it.",
        ],
      },
      {
        h: "Information our software customers store",
        p: ["A business that uses our software (for example a gym using Bodybuilder) decides what information about its own customers it enters. That business is responsible for that information; we store and process it only on its instructions and do not use it for our own purposes. If you are a customer of such a business, please contact that business first about your information."],
      },
      {
        h: "How long we keep it",
        p: ["We keep enquiry records for as long as they are useful for replying to you, invoices and payment records for the period tax and company law require, and software account data for as long as the account exists and for a reasonable period afterwards unless you ask us to delete it sooner."],
      },
      {
        h: "Security",
        p: ["We use encrypted connections (HTTPS), access controls and regular backups to protect information. No system is perfectly secure; if we learn of a breach affecting your information we will tell you as the law requires."],
      },
      {
        h: "Cookies",
        p: ["Our website and software use only the cookies and browser storage needed to keep you signed in and remember your preferences. If we add analytics or advertising cookies we will update this policy."],
      },
      {
        h: "Your choices",
        p: [`You can ask us for a copy of the personal information we hold about you, ask us to correct or delete it, or withdraw consent to marketing messages. Write to ${EMAIL}; we reply within 30 days. Some records, such as invoices, must be kept by law and cannot be deleted on request.`],
      },
      {
        h: "Changes to this policy",
        p: ["We may update this policy. The date at the top of the page shows when it was last changed."],
      },
      { h: "Contact and grievances", p: [`For any privacy question or complaint: ${CONTACT_LINE}`] },
    ],
  },
  {
    path: "/cancellation-and-refund",
    label: "Cancellation and Refund",
    title: "Cancellation and Refund Policy",
    description: "How to cancel an order or subscription with XOLNET Technologies Private Limited, when a refund is given, and how long a refund takes.",
    intro: `This policy explains how to cancel and when ${LEGAL} gives a refund. To cancel or ask for a refund, write to ${EMAIL} or call ${PHONE} with your invoice or order number.`,
    sections: [
      {
        h: "Software subscriptions (Bodybuilder, Superstar and other software)",
        list: [
          "You can cancel at any time. Cancelling stops all future charges, including automatic payments (mandates).",
          "A month or year that has already started is not refunded, in full or in part. You keep access until the end of the period you paid for.",
          "Free trials can be ended at any time at no cost.",
          "If you were charged twice, or charged after you cancelled, tell us and the extra charge is refunded in full.",
        ],
      },
      {
        h: "Digital marketing and website development",
        list: [
          "You can cancel a project or a monthly retainer by writing to us.",
          "Any advance paid is refunded after deducting the work already done and any costs already paid to others on your behalf, such as domain names, hosting, software licences or advertising spend.",
          "Fees for work that has been completed and delivered are not refundable.",
        ],
      },
      {
        h: "IT training (XOLNET Academy)",
        list: [
          "Cancel at least 3 days before the batch starts and the course fee is refunded in full.",
          "Once the batch has started the fee is not refundable. Where possible we will move you to a later batch of the same course instead.",
          "If we cancel a course or batch, the fee is refunded in full.",
        ],
      },
      {
        h: "IT products",
        list: [
          "An order can be cancelled for a full refund at any time before it is dispatched.",
          "Products ordered specially or configured to your requirement cannot be cancelled once we have placed the order with our supplier.",
          "After delivery, returns and replacements are covered by our Shipping and Exchange policy.",
        ],
      },
      {
        h: "How refunds are paid",
        p: [
          "An approved refund is made to the original payment method (the same card, UPI ID or bank account) within 7 working days of approval. Your bank may take a few more working days to show it in your account.",
          "For EMI purchases the refund goes to the card or lender that financed the purchase; any interest or fees charged by the bank are governed by the bank's own terms.",
        ],
      },
      { h: "Contact", p: [CONTACT_LINE] },
    ],
  },
  {
    path: "/shipping-and-exchange",
    label: "Shipping and Exchange",
    title: "Shipping and Exchange Policy",
    description: "How XOLNET Technologies Private Limited delivers software, services, training and IT products, and how to get a damaged or faulty product replaced.",
    intro: `This policy explains how ${LEGAL} delivers what you buy, and how to get a damaged, faulty or wrong product replaced.`,
    sections: [
      {
        h: "Software, services and training — delivered online",
        list: [
          "Software subscriptions (Bodybuilder, Superstar and other software) are activated online as soon as the payment is confirmed, usually within a few minutes. Nothing is shipped.",
          "Digital marketing and website work is delivered online on the timeline in your proposal.",
          "Training is delivered in our classroom in Sambalpur or online; batch details are sent by email, phone or WhatsApp after enrolment.",
        ],
      },
      {
        h: "IT products — delivery",
        list: [
          "We deliver within India. Local orders in and around Sambalpur may be delivered by our own staff or collected from our office.",
          "Products in stock are dispatched within 2 to 5 working days of payment. Delivery by courier usually takes a further 3 to 10 working days, depending on your location.",
          "Products ordered specially take longer; the expected date is given in the quotation.",
          "Delivery charges, if any, are shown in the quotation or invoice before you pay.",
          "We send the courier name and tracking number when the order is dispatched.",
          "Delivery times are estimates. We are not responsible for delays caused by the courier, weather or other events outside our control, and will keep you informed.",
        ],
      },
      {
        h: "When your order arrives",
        p: [`Please check the package when you receive it. If it is damaged, incomplete or not what you ordered, tell us within 48 hours of delivery at ${EMAIL} or ${PHONE}, with photos of the product and the packaging and your invoice number.`],
      },
      {
        h: "Exchange and replacement",
        list: [
          "A product that arrives damaged, does not work on arrival, or is not the product ordered is replaced with the same product at no extra cost, including pickup and re-delivery. If a replacement is not available we refund the amount paid.",
          "The product must be returned with its original box, accessories, manuals and invoice.",
          "We do not exchange products because of a change of mind, or products that have been used, damaged after delivery, or had their seal broken (for software licences and consumables).",
          "A fault that appears later is covered by the manufacturer's warranty. Warranty service is provided by the manufacturer's authorised service centres; we will help you raise the claim.",
        ],
      },
      {
        h: "Refunds",
        p: ["Where a refund is due it is paid as described in our Cancellation and Refund policy."],
      },
      { h: "Contact", p: [CONTACT_LINE] },
    ],
  },
];
