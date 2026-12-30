export const developerProfile = {
  fullName: "Muhammad Suliman Meer",
  shortName: "Suliman Meer",
  monogram: "MSM",
  role: "Full Stack Developer",
  tagline: "Python · Django · FastAPI · Next.js · Cloud & Hosting",
  status: "Open to new opportunities · Lahore, PK",
  location: "Johar Town, Lahore, Pakistan",
  timezone: "UTC+05:00",
  remoteNote: "Working remotely with UK, US & international teams",
  phone: "+92 311 7480168",
  phoneHref: "tel:+923117480168",
  email: "sulimanmeersadpara@gmail.com",
  emailHref: "mailto:sulimanmeersadpara@gmail.com",
  github: "https://github.com/sulimanmeersadpara",
  linkedin: "https://www.linkedin.com/in/salman-meer-07b48b365/",
  cvPath: "/SulimanMeerCV.pdf",
  portrait: "/48924a81-ffc2-4e42-9548-9d5d96a81a23.png",
  logo: "/logo.png",
  heroIntro:
    "I can take your website from idea to live, handling every task myself: database, backend and APIs in Python, Django or FastAPI, frontend in Next.js and React, then Docker, hosting, domain and SSL. I also put AI tools to full use, so the work moves faster.",
  aboutHeadline: "Turning complex requirements into reliable web systems.",
  aboutParagraphs: [
    "I am a Computer Science graduate and Full Stack Developer who builds and maintains production web applications from backend logic to responsive frontend interfaces.",
    "My core stack spans Python, Django, Django REST Framework, FastAPI, Next.js, React.js, and SQL databases — alongside domain, DNS, SSL, and server deployment workflows across Hostinger, Cloudflare, SiteGround, Vercel, and Docker.",
    "Currently at TS Ventures (and previously at 4xCode Software House), I both build applications from the ground up and step into established client codebases — understanding existing architecture, modifying features, refining business logic, and shipping dependable updates.",
  ],
  education: {
    degree: "BS in Computer Science",
    institution: "University of Baltistan",
    period: "2022 – 2025",
    fypTitle: "Sulli Shopping Center",
    fypDetail: "Full-stack Django & PostgreSQL e-commerce platform",
  },
  coreValues: [
    "Clean Code",
    "Codebase Ownership",
    "Problem Solver",
    "Best Practices",
    "Team Collaboration",
    "Production Hosting",
  ],
  identityShards: [
    {
      id: "backend",
      label: "Backend & APIs",
      tech: "Python · Django · DRF · FastAPI",
      detail: "RESTful APIs, authentication flows, ORM modeling, and business logic.",
    },
    {
      id: "frontend",
      label: "Frontend Craft",
      tech: "Next.js · React.js · Tailwind CSS",
      detail: "Responsive interfaces, reusable component systems, and smooth UX.",
    },
    {
      id: "codebases",
      label: "Codebase Mastery",
      tech: "Modifications · Refactoring · Debugging",
      detail: "Auditing existing client codebases, understanding logic, and shipping upgrades.",
    },
    {
      id: "devops",
      label: "Hosting & Domains",
      tech: "Hostinger · Cloudflare · SiteGround · Vercel",
      detail: "DNS routing, SSL/TLS setup, domain transfers, and zero-downtime deployments.",
    },
    {
      id: "foundations",
      label: "CS Foundations",
      tech: "PostgreSQL · MySQL · OOP · DSA",
      detail: "Structured relational schemas, clean abstractions, and performance tuning.",
    },
  ],
};

export const navigationSections = [
  { id: "projects", label: "Work" },
  { id: "skills", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const skillCategories = [
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Server logic, REST architecture & data validation",
    accent: "#9c6bff",
    items: ["Python", "Django", "Django REST Framework", "FastAPI"],
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    subtitle: "Modern React SSR, routing & utility styling",
    accent: "#28dafa",
    items: ["Next.js", "React.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "hosting",
    title: "Docker, Hosting & Domains",
    subtitle: "Containers, production deployment, DNS & SSL",
    accent: "#36e2a1",
    highlight: true,
    items: [
      "Docker",
      "Hostinger",
      "Cloudflare",
      "SiteGround",
      "Vercel",
      "DNS & Nameservers",
      "SSL / TLS & Domains",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational schema design & query optimization",
    accent: "#2563eb",
    items: ["PostgreSQL", "MySQL", "SQLite"],
  },
  {
    id: "auth",
    title: "Auth & Payments",
    subtitle: "Identity verification & payment integrations",
    accent: "#a88aff",
    items: ["JWT", "Google OAuth", "JazzCash"],
  },
  {
    id: "tools",
    title: "Languages, Tools & CS",
    subtitle: "Daily workflow, version control & core engineering",
    accent: "#60d4d6",
    items: [
      "C++",
      "Git",
      "GitHub",
      "Postman",
      "OOP",
      "DSA",
      "Problem Solving",
      "Team Collaboration",
    ],
  },
  {
    id: "ai",
    title: "AI-Powered Development",
    subtitle: "I use AI tools fully in my daily work, and check what they produce",
    accent: "#28dafa",
    items: ["GitHub Copilot", "Cursor AI", "AI-Assisted Coding", "AI Debugging", "Prompt Writing"],
  },
];

export const builtProjects = [
  {
    id: "vogue-fix-my-motor",
    number: "01",
    title: "Vogue Fix My Motor",
    category: "UK Automotive Business Platform",
    role: "Full Stack Developer",
    summary:
      "Production website for a UK-based automotive service business in Grays, Essex featuring dynamic content, vehicle registration lookup, and free quote capture.",
    stack: ["Next.js", "Tailwind CSS", "API Integration"],
    image: "/vogue.png",
    thumbnail: "/vogue.png",
    liveUrl: "https://voguefixmymotor.co.uk/",
    caseStudyUrl: "/projects/vogue-fix-my-motor",
    highlights: [
      "UK registration lookup & quotation intake form",
      "API-driven dynamic service & location pages",
      "Responsive layout tailored for mobile & desktop customers",
    ],
  },
  {
    id: "vogue-mercedes-engines",
    number: "02",
    title: "Vogue Mercedes Engines",
    category: "Engine Service Centre Platform",
    role: "Full Stack Developer",
    summary:
      "Dedicated Mercedes-Benz engine service centre platform combining vehicle registration search, repair booking, and customer management workflows.",
    stack: ["Next.js", "Tailwind CSS", "API Integration"],
    image: "/voguemercedies.png",
    thumbnail: "/voguemercedies.png",
    liveUrl: "https://voguemercedesdevelopmentengines.vercel.app/",
    caseStudyUrl: "/projects/vogue-mercedes-engines",
    highlights: [
      "Vehicle registration search & repair enquiry flow",
      "Structured service showcase & warranty highlights",
      "Deployed on Vercel with responsive UI architecture",
    ],
  },
  {
    id: "vogue-vans",
    number: "03",
    title: "Vogue Vans",
    category: "Commercial Van Sales & Maintenance",
    role: "Full Stack Developer",
    summary:
      "Commercial van sales and maintenance platform unifying engine sales, MOT diagnostics, and service booking under a clean digital storefront.",
    stack: ["Next.js", "Tailwind CSS", "API Integration"],
    image: "/voguevan.png",
    thumbnail: "/voguevan.png",
    liveUrl: "https://voguevanengines.co.uk/",
    caseStudyUrl: "/projects/vogue-vans",
    highlights: [
      "Van engine sales & maintenance service pathways",
      "Direct quotation & booking conversion flow",
      "API-backed content and fast static/SSR delivery",
    ],
  },
  {
    id: "range-rover-repairs",
    number: "04",
    title: "Range Rover Repairs",
    category: "Vehicle Repair & Tracking Platform",
    role: "Full Stack Developer",
    summary:
      "Specialist Range Rover repair and maintenance platform enabling customers to explore diagnostics, book services, and track repair progress.",
    stack: ["Next.js", "Tailwind CSS", "API Integration"],
    image: "/range.png",
    thumbnail: "/range.png",
    liveUrl: "https://rangeroverrepairs-test-development.vercel.app/",
    caseStudyUrl: "/projects/range-rover-repairs",
    highlights: [
      "Service booking & repair tracking user journey",
      "Structured vehicle service categories & quote triggers",
      "Responsive layout engineered with Next.js & Tailwind",
    ],
  },
  {
    id: "blogs-api-management",
    number: "05",
    title: "Blogs API Management",
    category: "Headless CMS & Editorial API",
    role: "Full Stack Developer",
    summary:
      "Django REST Framework blog platform with structured JSON API endpoints, gallery media support, admin panel, and content management workflow.",
    stack: ["Django", "Django REST Framework", "Python", "PostgreSQL"],
    image: "/blogs-live.png",
    thumbnail: "/blogs-live.png",
    liveUrl: "https://voguefixmymotor.co.uk/blog",
    caseStudyUrl: "/projects/blogs-api-management",
    highlights: [
      "RESTful blog list & slug endpoints with media galleries",
      "Django admin editorial management & publishing",
      "Powers live automotive blog content in production",
    ],
  },
  {
    id: "image-gallery",
    number: "06",
    title: "Image Gallery App",
    category: "Searchable Media Interface",
    role: "Full Stack Developer",
    summary:
      "Personal responsive photo gallery web application featuring real-time name search, category browsing, and clean grid presentation.",
    stack: ["React", "Tailwind CSS", "Responsive UI"],
    image: "/gallery.png",
    thumbnail: "/gallery.png",
    liveUrl: "https://sullimeer.pythonanywhere.com/",
    caseStudyUrl: "/projects/image-gallery",
    highlights: [
      "Instant search & category-based photo filtering",
      "Clean responsive card grid across screen sizes",
      "Fast client-side state & lightweight rendering",
    ],
  },
  {
    id: "sulli-shopping-center",
    number: "07",
    title: "Sulli Shopping Center",
    category: "Full-Stack E-Commerce Platform · FYP",
    role: "Full Stack Developer",
    summary:
      "Complete multi-role e-commerce platform with size & colour product variants, search & filtering, city/postal-code delivery calculation, staff permission dashboards, and checkout.",
    stack: ["Django", "React", "PostgreSQL", "Google OAuth", "JazzCash (Sandbox)"],
    image: "/sulli_home_page_with_products_and_filtrations.png",
    thumbnail: "/sulli.png",
    liveUrl: "https://sullimeer.pythonanywhere.com/",
    caseStudyUrl: "/projects/sulli-shopping-center",
    highlights: [
      "Variant-level pricing, stock & image management",
      "Role-based employee permissions & order fulfilment",
      "OTP registration, Google OAuth & order confirmation emails",
    ],
  },
];

export const contributedSitesByCompany = [
  {
    companyId: "tsventures",
    companyName: "TS Ventures",
    statusBadge: "Current Company",
    locationBadge: "Pakistan · United States · Canada",
    intro:
      "At TS Ventures, I work across live agency and US client platforms — diving into existing architectures, understanding complex business logic, implementing UI & functional modifications, and managing deployments across Hostinger, Cloudflare, and SiteGround.",
    sites: [
      {
        id: "tsventures-org",
        domain: "tsventures.org",
        name: "TS Ventures",
        sector: "Marketing & Software Partner",
        region: "PK · US · CA",
        image: "/sides-worked/tsventures/tsventures-home.png",
        url: "https://tsventures.org",
        contribution:
          "Maintained & updated company web platform, interactive sections, UI refinements, and production deployment configuration.",
      },
      {
        id: "bespokelimos-com",
        domain: "bespokelimos.com",
        name: "Bespoke Limos",
        sector: "NYC Luxury Chauffeur Service",
        region: "New York, USA",
        image: "/sides-worked/tsventures/bespokelimos.com.png",
        url: "https://bespokelimos.com",
        contribution:
          "Modified existing frontend layouts, service sections, booking/lead pathways, and understood full site logic for continuous updates.",
      },
      {
        id: "bigapplelimousines-com",
        domain: "bigapplelimousines.com",
        name: "Big Apple Limousines",
        sector: "Limousine & Party Bus Fleet",
        region: "New York City, USA",
        image: "/sides-worked/tsventures/bigapplelimousines.com.png",
        url: "https://bigapplelimousines.com",
        contribution:
          "Updated fleet presentation, rates/quote flows, UI components, and ongoing site maintenance within the existing codebase.",
      },
      {
        id: "excaliburcarservice-com",
        domain: "excaliburcarservice.com",
        name: "Excalibur Car Service",
        sector: "Executive Black Car & Sprinter",
        region: "Oklahoma, USA",
        image: "/sides-worked/tsventures/excaliburcarservice.com.png",
        url: "https://excaliburcarservice.com",
        contribution:
          "Implemented layout adjustments, fleet & service area updates, and logic-aligned content/UI changes.",
      },
      {
        id: "starforcesolutions-com",
        domain: "starforcesolutions.com",
        name: "Starforce Solutions",
        sector: "Digital Growth & Marketing Systems",
        region: "United States",
        image: "/sides-worked/tsventures/starforcesolutions.com.png",
        url: "https://starforcesolutions.com",
        contribution:
          "Enhanced existing pages, interactive components, conversion sections, and deployment updates.",
      },
    ],
  },
  {
    companyId: "4xcode",
    companyName: "4xCode Software House",
    statusBadge: "Previous Company",
    locationBadge: "UK Client Projects",
    intro:
      "During my tenure at 4xCode, alongside building new Next.js and Django applications, I took ownership of existing UK automotive and agency websites — mastering their booking/registration logic, rolling out seasonal & functional updates, and maintaining live deployments.",
    sites: [
      {
        id: "4xcode-com",
        domain: "4xcode.com",
        name: "4xCode Agency",
        sector: "Software Development Agency",
        region: "Global",
        image: "/sides-worked/4xcode/4xcode.com.png",
        url: "https://4xcode.com",
        contribution:
          "Worked inside the main agency codebase to refine service showcases, sections, and responsive UI components.",
      },
      {
        id: "voguetechnics-co-uk",
        domain: "voguetechnics.co.uk",
        name: "Vogue Technics",
        sector: "Range Rover & Land Rover Specialists",
        region: "United Kingdom",
        image: "/sides-worked/4xcode/voguetechnics.co.uk.png",
        url: "https://voguetechnics.co.uk",
        contribution:
          "Modified vehicle registration lookup flows, seasonal campaign banners, service pages, and API integrations.",
      },
      {
        id: "audiengines-co-uk",
        domain: "audiengines.co.uk",
        name: "Audi Engine Specialist",
        sector: "Audi Engine Rebuilds & Supply",
        region: "United Kingdom",
        image: "/sides-worked/4xcode/audiengines.co.uk.png",
        url: "https://audiengines.co.uk",
        contribution:
          "Updated engine quote forms, warranty badges, campaign overlays, and backend-connected enquiry flows.",
      },
      {
        id: "rangerover-garage-co-uk",
        domain: "rangerover-garage.co.uk",
        name: "Range Rover Garage",
        sector: "Specialist Diagnostics & Rebuilds",
        region: "United Kingdom",
        image: "/sides-worked/4xcode/rangerover-garage.co.uk.png",
        url: "https://rangerover-garage.co.uk",
        contribution:
          "Enhanced existing UI sections, vehicle reg quote flow, and responsive layout polish across devices.",
      },
      {
        id: "rangerovergarage-co-uk",
        domain: "rangerovergarage.co.uk",
        name: "RRG Range Rover Garage",
        sector: "Engine Rebuilds & Repairs",
        region: "United Kingdom",
        image: "/sides-worked/4xcode/rangerovergarage.co.uk.png",
        url: "https://rangerovergarage.co.uk",
        contribution:
          "Maintained & updated registration search workflows, promotional UI, and service content.",
      },
      {
        id: "wickrecovery-co-uk",
        domain: "wickrecovery.co.uk",
        name: "Wick Recovery 24/7",
        sector: "Emergency Vehicle Recovery",
        region: "Essex, UK",
        image: "/sides-worked/4xcode/wickrecovery.co.uk.png",
        url: "https://wickrecovery.co.uk",
        contribution:
          "Updated emergency callout lead form, service areas, and responsive interface elements.",
      },
    ],
  },
];

export const journeyMilestones = [
  {
    id: "tsventures",
    period: "Present",
    badge: "Current Role",
    role: "Full Stack Developer",
    organization: "TS Ventures",
    location: "Lahore · PK / US / CA Clients",
    summary:
      "Developing, modifying, and maintaining production web platforms across international client accounts. Stepping into established codebases to understand full system logic, shipping new features and UI enhancements, and managing domains, DNS, SSL, and hosting on Hostinger, Cloudflare, and SiteGround.",
    highlights: [
      "Existing Codebase Modifications & Logic Upgrades",
      "Hostinger, Cloudflare & SiteGround Deployments",
      "US & International Client Platforms",
      "Full-Stack Feature Delivery",
    ],
    tags: ["Next.js", "React", "Python", "Cloudflare", "Hostinger", "SiteGround"],
  },
  {
    id: "4xcode",
    period: "March 2026",
    badge: "Software House",
    role: "Full Stack Developer",
    organization: "4xCode Software House",
    location: "Lahore · UK Clients",
    logo: "/4xcode-logo.webp",
    photo: "/3302d5dd-7176-45ba-a988-a4a3050303e2 - Copy.png",
    summary:
      "Built and maintained production web applications for UK-based automotive and service businesses. Engineered REST APIs with Python, Django, DRF, and FastAPI alongside responsive Next.js and React interfaces, third-party API integrations, and live site modifications.",
    highlights: [
      "REST APIs with Django, DRF & FastAPI",
      "Responsive Next.js & React Interfaces",
      "UK Automotive Client Platforms",
      "Debugging & Feature Iterations",
    ],
    tags: ["Python", "Django", "DRF", "FastAPI", "Next.js", "PostgreSQL"],
  },
  {
    id: "uob-cs",
    period: "2022 – 2025",
    badge: "Education",
    role: "BS in Computer Science",
    organization: "University of Baltistan",
    location: "Computer Science · Graduated",
    summary:
      "Completed Bachelor of Science in Computer Science with strong foundations in Object-Oriented Programming, Data Structures & Algorithms, databases, and full-stack software engineering — culminating in the Sulli Shopping Center e-commerce platform as Final Year Project.",
    highlights: [
      "Object-Oriented Programming & DSA",
      "Relational Databases & Web Systems",
      "Final Year Project: Sulli Shopping Center",
      "Clean Architecture & Problem Solving",
    ],
    tags: ["OOP", "DSA", "C++", "Python", "SQL", "Software Engineering"],
  },
];

export const engineeringProcess = [
  {
    step: "01",
    title: "Understand",
    description:
      "Analyze requirements, user flows, or existing codebase logic thoroughly before writing or modifying code.",
  },
  {
    step: "02",
    title: "Build & Refine",
    description:
      "Architect clean APIs, solid data models, and responsive Next.js/React interfaces — or seamlessly upgrade live codebases.",
  },
  {
    step: "03",
    title: "Deploy & Secure",
    description:
      "Configure domains, Cloudflare DNS/SSL, and production hosting across Hostinger, SiteGround, Vercel, or Docker.",
  },
  {
    step: "04",
    title: "Improve",
    description:
      "Debug, monitor performance, and iterate quickly based on real-world client and user feedback.",
  },
];
