// One page per course and per main service, so each has its own address for Google to rank.
// Used by the React page (pages/Landing.jsx) and by the static HTML written at build time
// (scripts/prerender-seo.mjs), so visitors and search engines always read the same text.
//
// Course facts (duration, level, mode, topics) repeat the catalogue in the admin panel. If you
// change a course there, change it here too. `match` is the course or package title in the
// catalogue; its card links to the page.

const TRAINING = { label: "IT Training", path: "/it-training" };
const MARKETING = { label: "Digital Marketing", path: "/digital-marketing" };
const PRODUCTS = { label: "IT Products", path: "/it-products" };

const FEES = {
  q: "What are the course fees?",
  a: "Fees are shared on request. Call +91 9692791725 or send an enquiry with the batch you prefer, and we will reply with the current fee.",
};
const VISIT = {
  q: "Where are the classes held?",
  a: "Classroom batches are run by XOLNET Academy in Ainthapali, Sambalpur. You can also join the same course online from anywhere in Odisha or the rest of India.",
};

const course = (c) => ({
  type: "course",
  parent: TRAINING,
  eyebrow: "/// XOLNET Academy",
  enquiry: ["academy", c.match],
  cta: "Enquire About This Course",
  ...c,
  facts: [["Duration", c.duration], ["Level", c.level], ["Mode", "Online and classroom"], ["Fees", "Ask for a quote"]],
  faqs: [...c.faqs, VISIT, FEES],
});

const service = (s) => ({ type: "service", parent: MARKETING, eyebrow: "/// Digital Marketing", cta: "Get a Proposal", enquiry: ["marketing", s.match], ...s });

export const LANDING_PAGES = [
  service({
    path: "/seo-services-sambalpur",
    match: "Search Engine Optimization",
    label: "SEO Services",
    title: "SEO Services in Sambalpur, Odisha | Xolnet",
    description: "SEO services in Sambalpur from Xolnet: keyword research, on-page and technical SEO, Google Business Profile and a monthly ranking report.",
    h1: "SEO Services in Sambalpur",
    intro: "Search engine optimisation (SEO) helps people find your business on Google when they search for what you sell. Xolnet plans and carries out SEO for shops, clinics, institutes and service businesses in Sambalpur and across Odisha.",
    facts: [["Includes", "On-page, technical and local SEO"], ["Reporting", "Monthly ranking report"], ["Pricing", "Quote based on your website"]],
    sections: [
      { h: "What our SEO service includes", list: [
        "Keyword research: the words your customers type, and which of your pages should answer them",
        "On-page SEO: titles, descriptions, headings, internal links and page content",
        "Technical SEO: indexing, sitemap, page speed, mobile layout and structured data",
        "Local SEO: your Google Business Profile, so you can appear on Google Maps",
        "A monthly report on your rankings",
      ] },
      { h: "Local SEO for businesses in Sambalpur", p: [
        "Most local customers search with a place or with “near me”, and Google answers with a map and a short list of businesses. Appearing there depends on a complete Google Business Profile, a correct address and phone number everywhere online, and real customer reviews.",
        "We set up the profile, choose the right categories, and match your details across your website and business directories.",
      ] },
      { h: "How we start", p: [
        "We first check how your website looks to Google: which pages are indexed, what they rank for and what is blocking them. You get a clear list of fixes in order of importance, and a quote for the work.",
      ] },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Technical fixes can be picked up in days or weeks, while rankings usually build over several months. It depends on your competition and how new your website is. Nobody can guarantee a first position on Google." },
      { q: "Do I need a new website for SEO?", a: "Usually not. If your current website can be edited, we improve it. If it is too old or slow to fix sensibly, we will tell you and quote for a redesign separately." },
      { q: "What is the difference between SEO and Google Ads?", a: "SEO earns unpaid positions and builds up over time. Google Ads shows your business as soon as a campaign is live, and stops when you stop paying. Many businesses use both." },
    ],
    related: ["/google-ads-meta-ads-sambalpur", "/social-media-marketing-sambalpur", "/website-development"],
  }),
  service({
    path: "/social-media-marketing-sambalpur",
    match: "Social Media Marketing",
    label: "Social Media Marketing",
    title: "Social Media Marketing in Sambalpur | Xolnet",
    description: "Social media marketing in Sambalpur from Xolnet: content calendar, posts, reels and stories, community management and monthly insights.",
    h1: "Social Media Marketing in Sambalpur",
    intro: "Xolnet plans, creates and publishes social media content for businesses in Sambalpur and across Odisha, so your Instagram and Facebook pages stay active while you run the business.",
    facts: [["Includes", "Posts, reels and stories"], ["Planning", "Content calendar"], ["Reporting", "Monthly insights"]],
    sections: [
      { h: "What's included", list: [
        "A content calendar, so you know what is going out and when",
        "Posts, reels and stories designed for your brand",
        "Community management: replying to comments and messages",
        "Monthly insights on reach, engagement and enquiries",
      ] },
      { h: "Planned around your business", p: [
        "A restaurant, a coaching centre and a boutique need different content. We start with your customers, your offers and the local calendar, including festivals and admission seasons, then plan the month around them.",
        "Short videos matter on Instagram and Facebook, so we can also help with reels, product shoots and ad creatives.",
      ] },
      { h: "When to add paid ads", p: [
        "Regular posts build trust with people who already follow you. To reach new people in a chosen area quickly, we can promote the best posts or run a separate ad campaign.",
      ] },
    ],
    faqs: [
      { q: "Which platforms do you manage?", a: "Mainly Instagram and Facebook, and LinkedIn where it suits the business. We recommend the ones your customers use instead of posting everywhere." },
      { q: "Do I approve the posts first?", a: "Yes. We share the content calendar for your approval before anything is published." },
      { q: "Do you work with influencers?", a: "Yes. We help find creators who fit your audience, coordinate the content and measure the results." },
    ],
    related: ["/google-ads-meta-ads-sambalpur", "/seo-services-sambalpur", "/digital-marketing-course-sambalpur"],
  }),
  service({
    path: "/google-ads-meta-ads-sambalpur",
    match: "Performance Marketing",
    label: "Google & Meta Ads",
    title: "Google Ads & Meta Ads in Sambalpur | Xolnet",
    description: "Google Ads, Facebook and Instagram ad campaigns in Sambalpur by Xolnet: setup, audience targeting, creative testing and conversion tracking.",
    h1: "Google Ads & Meta Ads in Sambalpur",
    intro: "Paid ads put your business in front of people in Sambalpur and across Odisha as soon as a campaign is live. Xolnet sets up and manages campaigns on Google, Facebook and Instagram, and tracks which ones bring enquiries.",
    facts: [["Platforms", "Google, Facebook, Instagram"], ["Tracking", "Calls, forms and leads"], ["Budget", "You set the limit"]],
    sections: [
      { h: "What's included", list: [
        "Account and campaign setup on Google Ads and Meta Ads",
        "Audience targeting by area, interest and search terms",
        "A/B testing of ad creatives",
        "Conversion tracking for calls, forms and leads",
      ] },
      { h: "Google Ads or Meta Ads?", p: [
        "Google Ads reaches people who are already searching, such as someone looking for a laptop shop or a dentist nearby. It suits services people need now.",
        "Meta Ads reaches people while they scroll Facebook and Instagram. It suits offers, events, admissions and products that look good in a photo or video.",
      ] },
      { h: "Where the click goes matters", p: [
        "An ad only works if the page behind it loads quickly and makes it easy to call or enquire. We can build a landing page for the campaign, so the visitor sees the same offer that was in the ad.",
      ] },
    ],
    faqs: [
      { q: "How much should I spend on ads?", a: "You choose the budget and can change or pause it at any time. We suggest a starting amount after looking at your area, your service and the competition." },
      { q: "Is the ad budget separate from your fee?", a: "Yes. The ad budget goes to Google or Meta, and our management fee is quoted separately." },
      { q: "Can ads run only in Sambalpur?", a: "Yes. Campaigns can target Sambalpur, a radius around your shop, Bhubaneswar or all of Odisha." },
    ],
    related: ["/seo-services-sambalpur", "/social-media-marketing-sambalpur", "/website-development"],
  }),

  course({
    path: "/full-stack-development-course-sambalpur",
    match: "Full Stack Development",
    label: "Full Stack Development",
    duration: "6 months",
    level: "Beginner to advanced",
    topics: ["HTML and CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    title: "Full Stack Development Course in Sambalpur | Xolnet",
    description: "6-month Full Stack Development course in Sambalpur at XOLNET Academy: HTML, CSS, JavaScript, React, Node.js and MongoDB. Online or classroom.",
    h1: "Full Stack Development Course in Sambalpur",
    intro: "Learn to build complete web applications, from the page a visitor sees to the database behind it. This 6-month course at XOLNET Academy starts from the basics and is taught online and in the classroom in Sambalpur.",
    sections: [
      { h: "What you will learn", list: [
        "HTML and CSS: structure and style web pages that work on phones and computers",
        "JavaScript: make pages interactive and work with data",
        "React: build modern user interfaces from reusable components",
        "Node.js: write the server side of an application",
        "MongoDB: store and query the data your app needs",
      ] },
      { h: "Who this course is for", p: [
        "It suits students and graduates who want to become web developers, and working people who want to move into software. You do not need programming experience, only regular practice time.",
      ] },
      { h: "Learning by building", p: [
        "You practise on hands-on projects with guidance from a mentor, so you finish with work you can show. Placement support is available with this course.",
      ] },
    ],
    faqs: [
      { q: "Can a beginner join the full stack course?", a: "Yes. It begins with HTML and CSS and moves to React and Node.js step by step." },
      { q: "Is a job guaranteed?", a: "No. We offer placement support, but the result depends on your skills, your projects and the employer." },
    ],
    related: ["/python-course-sambalpur", "/java-course-sambalpur", "/sql-database-course-sambalpur"],
  }),
  course({
    path: "/python-course-sambalpur",
    match: "Python Programming",
    label: "Python",
    duration: "3 months",
    level: "Beginner to advanced",
    topics: ["Python", "Django", "Automation", "Pandas"],
    title: "Python Course in Sambalpur | Xolnet Academy",
    description: "3-month Python course in Sambalpur at XOLNET Academy: Python basics, automation, Django web apps and data handling with Pandas. Online or classroom.",
    h1: "Python Course in Sambalpur",
    intro: "Python is one of the easiest programming languages to start with, and it is used for websites, automation, data and AI. This 3-month course at XOLNET Academy takes you from the first line of code to working projects.",
    sections: [
      { h: "What you will learn", list: [
        "Python basics: variables, conditions, loops, functions and files",
        "Automation: write scripts that handle repetitive office and computer tasks",
        "Django: build and run a web application",
        "Pandas: clean, sort and analyse data from spreadsheets and other sources",
      ] },
      { h: "Who this course is for", p: [
        "It suits school leavers, college students, office staff who work with data, and anyone who wants a first programming language. No coding background is needed.",
      ] },
      { h: "What to learn after Python", p: [
        "Python is the base for our Artificial Intelligence course. If you enjoy the Django part more, Full Stack Development is a natural next step.",
      ] },
    ],
    faqs: [
      { q: "Is Python good for a first programming language?", a: "Yes. Its code is short and readable, so beginners can concentrate on solving problems." },
      { q: "Do I need my own laptop?", a: "A laptop helps you practise at home, and you will need a computer for online classes. Tell us if you do not have one and we will explain your options." },
    ],
    related: ["/ai-course-sambalpur", "/full-stack-development-course-sambalpur", "/sql-database-course-sambalpur"],
  }),
  course({
    path: "/java-course-sambalpur",
    match: "Core & Advanced Java",
    label: "Java",
    duration: "4 months",
    level: "Beginner to advanced",
    topics: ["Core Java", "Object-oriented programming", "JDBC", "Spring Boot"],
    title: "Java Course in Sambalpur: Core & Advanced | Xolnet",
    description: "4-month Core and Advanced Java course in Sambalpur at XOLNET Academy: OOP, collections, JDBC and Spring Boot. Online or classroom batches.",
    h1: "Core & Advanced Java Course in Sambalpur",
    intro: "Java runs banking systems, business software and Android apps, and it is part of many college syllabuses. This 4-month course at XOLNET Academy covers Core Java first, then the advanced tools used to build real applications.",
    sections: [
      { h: "What you will learn", list: [
        "Core Java: syntax, data types, control flow and exception handling",
        "Object-oriented programming: classes, inheritance, interfaces and polymorphism",
        "Collections: lists, sets and maps, and when to use each",
        "JDBC: connect a Java program to a database",
        "Spring Boot: build a working back-end application",
      ] },
      { h: "Who this course is for", p: [
        "It suits BCA, MCA, B.Tech and diploma students who want to understand Java beyond the exam, and graduates preparing for software developer interviews.",
      ] },
      { h: "Projects and support", p: [
        "You build applications during the course with help from a mentor. Placement support is available with this course.",
      ] },
    ],
    faqs: [
      { q: "Should I learn Java or Python first?", a: "Python is quicker to start. Java teaches object-oriented programming more strictly and suits enterprise software roles. If your college teaches Java, start there." },
      { q: "Can I join only for Core Java?", a: "Tell us what you need when you enquire, and we will suggest a suitable batch." },
    ],
    related: ["/full-stack-development-course-sambalpur", "/sql-database-course-sambalpur", "/python-course-sambalpur"],
  }),
  course({
    path: "/ccna-course-sambalpur",
    match: "Networking (CCNA)",
    label: "CCNA Networking",
    duration: "3 months",
    level: "Beginner to intermediate",
    topics: ["TCP/IP", "Routing", "Switching", "Firewalls"],
    title: "CCNA Networking Course in Sambalpur | Xolnet",
    description: "3-month CCNA networking course in Sambalpur at XOLNET Academy: TCP/IP, subnetting, routing, switching, Wi-Fi and firewalls with hands-on labs.",
    h1: "CCNA Networking Course in Sambalpur",
    intro: "Every office, bank, hospital and college depends on a network that works. This 3-month course at XOLNET Academy teaches networking at CCNA level, with hands-on lab practice.",
    sections: [
      { h: "What you will learn", list: [
        "TCP/IP: how devices find and talk to each other",
        "Subnetting: plan and divide IP addresses with confidence",
        "Routing: connect different networks together",
        "Switching: set up the local network inside a building",
        "Wi-Fi, firewalls and the basics of network security",
      ] },
      { h: "Who this course is for", p: [
        "It suits students who want to become network or system administrators, hardware technicians who want to add networking, and IT support staff.",
      ] },
      { h: "About the Cisco certification", p: [
        "CCNA is a certification from Cisco. The exam is booked with Cisco's testing partner and has its own fee, separate from this course. We can help you decide when you are ready for it.",
      ] },
    ],
    faqs: [
      { q: "Do I need a technical background for CCNA?", a: "No. You should be comfortable using a computer. The course starts with how networks work." },
      { q: "Does the course fee include the Cisco exam?", a: "No. Cisco's exam fee is separate and is paid when you book the exam." },
    ],
    related: ["/cyber-security-course-sambalpur", "/itil-course-sambalpur", "/python-course-sambalpur"],
  }),
  course({
    path: "/cyber-security-course-sambalpur",
    match: "Cyber Security",
    label: "Cyber Security",
    duration: "3 months",
    level: "Intermediate",
    topics: ["Ethical hacking", "Kali Linux", "SIEM", "VAPT"],
    title: "Cyber Security Course in Sambalpur | Xolnet",
    description: "3-month cyber security course in Sambalpur at XOLNET Academy: ethical hacking, Kali Linux, SIEM and VAPT in a hands-on lab. Online or classroom.",
    h1: "Cyber Security Course in Sambalpur",
    intro: "Learn how attacks happen and how to stop them. This 3-month course at XOLNET Academy covers ethical hacking, network defence and security tools in a lab environment.",
    sections: [
      { h: "What you will learn", list: [
        "Ethical hacking: think like an attacker, legally and with permission",
        "Kali Linux: the toolkit used by security testers",
        "VAPT: find weaknesses, test them and report them clearly",
        "SIEM: collect logs and spot suspicious activity",
        "Threat analysis and network defence",
      ] },
      { h: "Who this course is for", p: [
        "This is an intermediate course. It suits people who already know basic networking and are comfortable with computers. If you are new to networking, start with CCNA and join this course afterwards.",
      ] },
      { h: "Practice in a safe lab", p: [
        "You practise only on lab systems made for training. Testing a website or network without the owner's permission is illegal in India, and the course teaches you to work within the law.",
      ] },
    ],
    faqs: [
      { q: "Do I need to know programming?", a: "It helps but is not required to start. Networking basics matter more." },
      { q: "Is ethical hacking legal?", a: "Yes, when the owner of the system has given permission. The course covers this from the start." },
    ],
    related: ["/ccna-course-sambalpur", "/python-course-sambalpur", "/itil-course-sambalpur"],
  }),
  course({
    path: "/ai-course-sambalpur",
    match: "Artificial Intelligence",
    label: "Artificial Intelligence",
    duration: "4 months",
    level: "Intermediate to advanced",
    topics: ["Machine learning", "Deep learning", "Generative AI", "Python"],
    title: "Artificial Intelligence (AI) Course in Sambalpur | Xolnet",
    description: "4-month AI course in Sambalpur at XOLNET Academy: machine learning, deep learning and generative AI with Python projects. Online or classroom.",
    h1: "Artificial Intelligence (AI) Course in Sambalpur",
    intro: "Go beyond using AI tools and learn how they are built. This 4-month course at XOLNET Academy covers machine learning, deep learning and generative AI with Python and practical projects.",
    sections: [
      { h: "What you will learn", list: [
        "Python for AI: prepare and explore data",
        "Machine learning: train models that predict and classify, and check how well they work",
        "Deep learning: neural networks for images and text",
        "Generative AI: use language models inside your own applications",
      ] },
      { h: "Who this course is for", p: [
        "It suits students and professionals who already know some Python. If you have not programmed before, take the Python course first and then continue here.",
      ] },
      { h: "Projects, not just theory", p: [
        "Each part of the course is tied to a project, so you learn to choose a method, build it and explain the result.",
      ] },
    ],
    faqs: [
      { q: "Can I join the AI course without knowing Python?", a: "We recommend learning Python first. Our 3-month Python course prepares you for it." },
      { q: "Do I need strong mathematics?", a: "School-level algebra and statistics are enough to begin. The other ideas are explained as they come up." },
    ],
    related: ["/python-course-sambalpur", "/sql-database-course-sambalpur", "/full-stack-development-course-sambalpur"],
  }),
  course({
    path: "/digital-marketing-course-sambalpur",
    match: "Digital Marketing",
    label: "Digital Marketing Course",
    duration: "3 months",
    level: "Beginner to advanced",
    topics: ["SEO", "Social media", "Google Ads", "Analytics"],
    title: "Digital Marketing Course in Sambalpur | Xolnet",
    description: "3-month digital marketing course in Sambalpur at XOLNET Academy: SEO, social media, Google and Meta ads, and analytics. Online or classroom.",
    h1: "Digital Marketing Course in Sambalpur",
    intro: "Learn digital marketing from a team that also does it for clients. This 3-month course at XOLNET Academy covers SEO, social media, paid ads and analytics, and you run campaigns from start to finish.",
    sections: [
      { h: "What you will learn", list: [
        "SEO: help a website appear on Google",
        "Social media: plan content and grow a page",
        "Google and Meta ads: set up, target and improve a paid campaign",
        "Content: write posts, pages and ads that people respond to",
        "Analytics: read the numbers and decide what to do next",
      ] },
      { h: "Who this course is for", p: [
        "It suits students looking for a job-oriented skill, business owners who want to market their own shop, and anyone who wants to freelance. No technical background is needed.",
      ] },
      { h: "Learn it, or have it done", p: [
        "If you own a business and would rather have a team handle this for you, see our digital marketing services instead.",
      ] },
    ],
    faqs: [
      { q: "Do I need a degree to learn digital marketing?", a: "No. Basic computer skills and regular practice are enough to start." },
      { q: "Will I work on real campaigns?", a: "Yes. The course is practical, and you plan and run campaigns end to end." },
    ],
    related: ["/seo-services-sambalpur", "/social-media-marketing-sambalpur", "/full-stack-development-course-sambalpur"],
  }),
  course({
    path: "/sql-database-course-sambalpur",
    match: "Database Management",
    label: "SQL & Databases",
    duration: "2 months",
    level: "Beginner to intermediate",
    topics: ["SQL", "MySQL", "Oracle", "MongoDB"],
    title: "SQL & Database Course in Sambalpur | Xolnet",
    description: "2-month SQL and database management course in Sambalpur at XOLNET Academy: SQL, MySQL, Oracle and MongoDB with practical projects.",
    h1: "SQL & Database Management Course in Sambalpur",
    intro: "Almost every app, shop and office stores its records in a database. This 2-month course at XOLNET Academy teaches you to design, query and manage them with SQL, MySQL, Oracle and MongoDB.",
    sections: [
      { h: "What you will learn", list: [
        "SQL: find, filter, join and summarise data",
        "Database design: tables, keys and relationships that avoid duplicate data",
        "MySQL and Oracle: work with two widely used relational databases",
        "MongoDB: store data as documents, and know when that is the better choice",
      ] },
      { h: "Who this course is for", p: [
        "It suits computer science students, office staff who have outgrown spreadsheets, and programmers who want a stronger base. Beginners are welcome.",
      ] },
      { h: "A useful partner to programming", p: [
        "SQL is asked about in many developer and data interviews. It goes well with our Python, Java and Full Stack courses.",
      ] },
    ],
    faqs: [
      { q: "Can I learn SQL without programming?", a: "Yes. SQL reads much like English, and you can use it without knowing another programming language." },
      { q: "What is the difference between MySQL and MongoDB?", a: "MySQL stores data in tables with fixed columns. MongoDB stores flexible documents. The course covers both and when to use each." },
    ],
    related: ["/python-course-sambalpur", "/java-course-sambalpur", "/full-stack-development-course-sambalpur"],
  }),
  course({
    path: "/itil-course-sambalpur",
    match: "ITIL Foundation",
    label: "ITIL Foundation",
    duration: "4 weeks",
    level: "Beginner",
    topics: ["ITIL 4", "Service desk", "Incident management", "Change management"],
    title: "ITIL 4 Foundation Training in Sambalpur | Xolnet",
    description: "4-week ITIL 4 Foundation training in Sambalpur at XOLNET Academy: service desk, incident and change management. Online or classroom batches.",
    h1: "ITIL 4 Foundation Training in Sambalpur",
    intro: "ITIL is a widely used set of practices for running IT services. This 4-week course at XOLNET Academy explains it in plain language and helps you prepare for the ITIL 4 Foundation exam.",
    sections: [
      { h: "What you will learn", list: [
        "The main ideas and vocabulary of ITIL 4",
        "Service desk: how requests and problems are received and tracked",
        "Incident management: restore service quickly when something breaks",
        "Change management: make changes without causing new problems",
      ] },
      { h: "Who this course is for", p: [
        "It suits IT support and service desk staff, team leads, and graduates applying to IT service companies. It is not a programming course.",
      ] },
      { h: "About the certification exam", p: [
        "The ITIL 4 Foundation certificate is awarded by an outside exam body, and its exam fee is separate from this course. We help you prepare and explain how to book it.",
      ] },
    ],
    faqs: [
      { q: "Is there any requirement before ITIL Foundation?", a: "No. It is the entry level, so beginners can join." },
      { q: "Does the course fee include the exam?", a: "No. The exam fee is separate and is paid to the exam provider." },
    ],
    related: ["/ccna-course-sambalpur", "/cyber-security-course-sambalpur", "/it-training"],
  }),

  {
    type: "service",
    path: "/laptops-desktops-sambalpur",
    label: "Laptops & Desktops",
    parent: PRODUCTS,
    eyebrow: "/// IT Products",
    enquiry: ["products", "Laptops and desktops"],
    cta: "Request a Quote",
    title: "Laptops & Desktop Computers in Sambalpur | Xolnet",
    description: "Buy laptops, desktops, parts and accessories in Sambalpur from Xolnet. Tell us your use and budget and get a quote for one computer or a bulk order.",
    h1: "Laptops & Desktop Computers in Sambalpur",
    intro: "Tell Xolnet what you will use the computer for and what you want to spend, and we will quote for a laptop or desktop that fits. We supply students, home users, shops and offices in Sambalpur and across Odisha.",
    facts: [["Supply", "Single pieces and bulk orders"], ["Pricing", "Quote by phone or email"], ["Phone", "+91 9692791725"]],
    sections: [
      { h: "What we supply", list: [
        "Laptops, desktops, tablets and servers",
        "Monitors, keyboards, mice and webcams",
        "Parts for repairs and upgrades: RAM, SSDs, hard disks, processors, motherboards and graphics cards",
        "Laptop batteries, chargers and keyboards",
        "Printers, scanners, toner, UPS and networking equipment",
      ] },
      { h: "How to choose the right computer", list: [
        "Study, browsing and office work: a mid-range processor with 8 GB of RAM and an SSD is usually enough",
        "Programming and multitasking: 16 GB of RAM makes a clear difference",
        "Video editing, design, CAD or AI: ask for 16 GB or more and a separate graphics card",
        "Old but working computer: replacing a hard disk with an SSD often makes it feel new for much less than a new one",
      ] },
      { h: "Bulk orders for offices, schools and labs", p: [
        "Send us your list with quantities and we will prepare one quotation for everything, including networking and printers. If you are not sure of the specification, describe the work and we will suggest it.",
      ] },
    ],
    faqs: [
      { q: "Why are prices not shown on the website?", a: "Computer prices change often and depend on the model and quantity. Ask for a quote and you will get the current price." },
      { q: "Can you help me upgrade my old laptop?", a: "Send us the laptop's model number. We will tell you which RAM, SSD, battery or charger fits it and quote for the part." },
    ],
    related: ["/it-products", "/ccna-course-sambalpur", "/contact"],
  },
];

const LINK_LABELS = {
  "/website-development": "Website Development",
  "/it-training": "All IT Courses",
  "/it-products": "All IT Products",
  "/contact": "Contact Xolnet",
};
export const linkLabel = (path) => LANDING_PAGES.find((p) => p.path === path)?.label || LINK_LABELS[path];

// Address of the page for a catalogue card, if it has one. Courses and packages can share a
// title ("Digital Marketing"), so the type decides.
export const landingPathFor = (type, title) => LANDING_PAGES.find((p) => p.type === type && p.match === title)?.path;
