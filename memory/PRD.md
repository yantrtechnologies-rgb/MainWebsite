# XOLNET Technologies — PRD

## Original problem
Premium responsive website for XOLNET Technologies combining Digital Marketing, IT Products (quote-only) and IT Training. First release: homepage + marketing pages + enquiry/lead forms + admin lead dashboard, JWT auth with seeded admin, email notification on new enquiries, no payments.

## Architecture
React (Vite, Tailwind, shadcn) frontend; FastAPI + MongoDB backend; Brevo transactional email for lead notifications.

## Implemented
- Initial build: pages (Home, Digital Marketing, IT Products, IT Training, Work, About, Contact, Login, Admin), enquiry modal, admin lead dashboard (status, notes, follow-up, search, CSV)
- Follow-up update:
  - Gold logo in navbar, footer and as favicon (/logo.webp, /favicon.png); title "XOLNET Technologies"
  - Contact: info@xolnet.in, 9692791725, C/o Deenabandhu Patel, Pragati Vihar, Ainthapali, Sambalpur, Odisha
  - Budget is now a free-text field
  - Product prices removed → "Price on request" + Request a Quote
  - Catalog (courses 9, DM packages 9, IT accessories 40) stored in MongoDB, editable at /admin/content by admin + staff; images by upload (S3 bucket storage) or pasted link
- Success Stories (6 sample reviews tagged "Sample review") + 15 client names in a left→right scrolling strip on Home; both editable at /admin/content (tabs Success Stories, Client Logos)
- PAUSED: Razorpay payment requests (user skipped key entry; razorpay pip installed, no code yet)
- Code-review refactor (2026-10): AdminDashboard split into admin/* components + useLeads; EnquiryModal split into enquiry/EnquirySteps + useEnquiryForm; backend email checks and catalog routes split into helpers; tests read admin creds from backend/.env; shell=True removed. Regression iteration_5 passed.
- Known: seed_admin resets the admin password to ADMIN_PASSWORD on every restart (auth change pending user approval)
- Meet Our Experts section on Home (15+ years overall experience)
- Testing: iteration_4 passed (18/18 catalog tests, frontend 100%)
- Enquiries need phone OR email (enforced on the frontend and backend); vertical restricted to allowed values
  - Floating WhatsApp button (wa.me/919692791725 with a ready-made hello message) on all public pages
  - Customer thank-you email (reference ID, request summary, company contacts), sent when the customer gives an email; retries on 429
  - Google Map embed + directions link on the Contact page
  - Testing: iteration_3 passed 100%
  - Footer column links go straight to their pages (Digital Marketing → /digital-marketing)
  - Dropdown menus now have a solid background with readable text (Contact enquiry-type fix)
- Testing: iteration_2 passed 100% on backend and frontend

## Backlog
- P1: Replace demo content (products, courses, case studies) with real content
- P1: Harden the X-Forwarded-For rate-limit key
- P2: Payments, student LMS, product orders (deferred)
