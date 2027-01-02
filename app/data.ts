export type Service = {
  slug: string;
  navTitle: string;
  title: string;
  summary: string;
  bestFor: string;
  problem: string;
  deliverables: string[];
  technologies: string[];
  inputs: string[];
  outOfScope: string[];
  pricingLabel: string;
  cta: string;
};

export const brand = {
  name: "Anshu Dev Studio",
  founder: "Anshu Kumari",
  location: "Bengaluru, India",
  experience: "Approximately 4 years of professional development experience",
  availability:
    "Taking on selected freelance projects alongside full-time work",
  capacity:
    "Currently around 5-7 hours per week for freelance work and business development. Project scope and availability are confirmed before quoting.",
};

export const services: Service[] = [
  {
    slug: "business-websites",
    navTitle: "Business websites",
    title: "Business Websites & Landing Pages",
    summary:
      "A clear, responsive online presence that helps potential customers understand your business and get in touch.",
    bestFor:
      "Local businesses, consultants, service providers, small companies and startups that need a clear public-facing website.",
    problem:
      "An outdated site, unclear services, weak mobile experience or missing inquiry path can make it harder for visitors to take the next step.",
    deliverables: [
      "Page structure and responsive interface",
      "Reusable content sections and clear contact paths",
      "Basic metadata and on-page SEO setup",
      "Deployment guidance and handover",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    inputs: [
      "Business and service information",
      "Brand assets and approved imagery",
      "Contact details and any required integrations",
    ],
    outOfScope: [
      "Large-scale copywriting or brand identity",
      "Paid ads, subscriptions and stock assets",
      "Complex booking, payment or custom integrations unless quoted",
    ],
    pricingLabel:
      "Starter pages from INR 9,999; business websites from INR 19,999",
    cta: "Get a Website Estimate",
  },
  {
    slug: "web-applications",
    navTitle: "React & Next.js",
    title: "React & Next.js Web Development",
    summary:
      "Purpose-built web experiences for products, teams and business workflows.",
    bestFor:
      "Startups and businesses with a defined portal, dashboard, internal workflow or product requirement.",
    problem:
      "Manual processes, disconnected tools or spreadsheet-heavy workflows may need a focused web application that fits how the business works.",
    deliverables: [
      "React or Next.js application interface",
      "Backend, database and API integration as scoped",
      "Authentication and roles where required",
      "Testing, deployment support and handover",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB or SQL",
      "REST APIs",
    ],
    inputs: [
      "Core user workflows and business goals",
      "Existing system or API requirements",
      "Access, roles and data needs",
    ],
    outOfScope: [
      "Complex enterprise architecture",
      "Extensive data migration or undefined future features",
      "Ongoing infrastructure and third-party fees unless listed",
    ],
    pricingLabel:
      "Defined application scopes from INR 35,000; final quote after discovery",
    cta: "Discuss an Application",
  },
  {
    slug: "maintenance",
    navTitle: "Maintenance & bug fixing",
    title: "Website Support & Improvements",
    summary:
      "Practical help to fix issues, improve an existing site and keep your product moving.",
    bestFor:
      "Owners of existing websites and applications who need reliable fixes or incremental improvements.",
    problem:
      "A useful website or product can still need responsive corrections, bug investigation, small features or deployment help.",
    deliverables: [
      "Codebase and access review",
      "Bug investigation and scoped fixes",
      "Responsive UI or small feature improvements",
      "Performance review and deployment assistance",
    ],
    technologies: [
      "React and Next.js",
      "TypeScript and JavaScript",
      "APIs and integrations",
      "AWS, Docker or Vercel where relevant",
    ],
    inputs: [
      "A clear description of the issue or requested change",
      "Relevant access and existing documentation",
      "Expected priority and constraints",
    ],
    outOfScope: [
      "24/7 availability or instant response",
      "Unscoped ongoing support or an SLA",
      "Major features beyond the agreed task or monthly scope",
    ],
    pricingLabel:
      "Custom estimate based on the issue, hours and support expectations",
    cta: "Request Support",
  },
];

export type PricePackage = {
  slug: string;
  name: string;
  price: string;
  bestFor: string;
  outcome: string;
  included: string[];
  assumptions: string;
  timeline: string;
  serviceHref: string;
};
export const pricing: PricePackage[] = [
  {
    slug: "starter-website",
    name: "Starter Landing Page / Simple Website",
    price: "INR 9,999",
    bestFor:
      "A small business or founder with one focused offer and content ready to share.",
    outcome:
      "A compact, responsive web presence that explains the offer and gives visitors a clear way to reach out.",
    included: [
      "One focused landing page or compact site, agreed in scope",
      "Responsive interface and contact path",
      "Basic page metadata",
      "Deployment handover guidance",
    ],
    assumptions:
      "Final sections and integrations are agreed before work starts. Copywriting, branding and paid third-party services are separate unless included in the proposal.",
    timeline: "Schedule confirmed after scope and content review.",
    serviceHref: "/services#business-websites",
  },
  {
    slug: "business-website",
    name: "Business Website",
    price: "INR 19,999",
    bestFor:
      "A local service business, consultant or small company that needs a more complete public-facing website.",
    outcome:
      "A clear set of business pages that helps prospective customers understand services and take the next step.",
    included: [
      "Page list and content structure agreed in scope",
      "Responsive layouts and inquiry paths",
      "Basic technical and on-page SEO setup",
      "Deployment and handover guidance",
    ],
    assumptions:
      "The final estimate depends on content readiness, page requirements and integrations. Large-scale copywriting and paid services are excluded unless listed.",
    timeline: "Schedule confirmed after scope and content review.",
    serviceHref: "/services#business-websites",
  },
  {
    slug: "custom-web-application",
    name: "Custom Web Application",
    price: "From INR 35,000",
    bestFor:
      "A business or startup with a defined workflow, portal, dashboard or product feature to build.",
    outcome:
      "A scoped application foundation for an agreed set of users and workflows.",
    included: [
      "Discovery and feature scope",
      "Responsive interface for agreed workflows",
      "Backend/API integration as scoped",
      "Testing and deployment handover",
    ],
    assumptions:
      "This is a starting estimate, not a fixed price. Authentication, roles, data migration, hosting and third-party services are estimated from requirements.",
    timeline: "Milestones and schedule confirmed after discovery.",
    serviceHref: "/services#react-nextjs",
  },
  {
    slug: "mvp-saas",
    name: "MVP / SaaS Product",
    price: "Custom quote",
    bestFor:
      "A founder or business validating a focused first release of a product idea.",
    outcome:
      "A deliberately scoped first version with priorities and milestones agreed in advance.",
    included: [
      "Feature review and prioritization",
      "Defined user journeys",
      "Selected application and integration work",
      "Release and handover plan",
    ],
    assumptions:
      "A discovery discussion is required. Complex or undefined product scope is assessed individually; future features are not included by default.",
    timeline: "Milestones and schedule confirmed after discovery.",
    serviceHref: "/services#react-nextjs",
  },
  {
    slug: "support-maintenance",
    name: "Fixes & Maintenance",
    price: "Custom quote",
    bestFor:
      "An owner of an existing website or application who needs a defined fix or support scope.",
    outcome:
      "Targeted work to address an issue or keep an existing product useful.",
    included: [
      "Initial issue and access review",
      "Agreed fixes or support tasks",
      "Relevant testing",
      "Clear handover notes",
    ],
    assumptions:
      "Quoted per task or against an agreed monthly scope. No 24/7 response or SLA is implied.",
    timeline: "Confirmed after codebase and availability review.",
    serviceHref: "/services#maintenance",
  },
];

export const processSteps = [
  ["01", "Tell me what you need", "Share your idea or website requirement."],
  [
    "02",
    "Discuss scope and cost",
    "Agree deliverables, estimate and timeline.",
  ],
  ["03", "Development", "I build the agreed features and share progress."],
  ["04", "Review and launch", "Test, make agreed refinements and deploy."],
] as const;

export const faqs = [
  [
    "What kinds of projects do you take on?",
    "I focus on business websites, React and Next.js development, and maintenance or bug fixing. Complex SaaS or MVP work is scoped after discussion.",
  ],
  [
    "Do you work with businesses outside India?",
    "Yes. I am based in Bengaluru and can work remotely with suitable clients elsewhere. Working hours and project expectations are discussed first.",
  ],
  [
    "How much does a website or application cost?",
    "Starting estimates are shown on the Services page. A final quote depends on scope, content readiness, integrations and complexity.",
  ],
  [
    "How long does a project take?",
    "The schedule is agreed after reviewing scope, content, integrations and current availability. Client approvals and feedback also affect timing.",
  ],
  [
    "Can you improve an existing website or application?",
    "Yes. I start by reviewing the codebase, the issue and required access, then estimate the agreed work.",
  ],
  [
    "Do you provide maintenance after launch?",
    "I can discuss a specific task or a clearly defined support scope. I do not promise 24/7 response or an unagreed SLA.",
  ],
  [
    "What do you need from me to start?",
    "A short explanation of your business, users, goal and the problem to solve is enough for an initial conversation.",
  ],
  [
    "How do payments and milestones work?",
    "Work starts after written scope approval and an agreed advance payment. A small project may use an advance to reserve the work and the balance before handover; the exact schedule is agreed in the proposal.",
  ],
  [
    "Do you work alone or as an agency?",
    "Anshu Dev Studio is independently operated by me, Anshu Kumari. You communicate directly with the developer doing the work.",
  ],
  [
    "Can you build a full SaaS product?",
    "I can discuss a focused, defined first release. Large or open-ended products need careful discovery and may not fit current capacity.",
  ],
] as const;

export const commercialNotes = [
  "Hosting, domains, paid third-party services, stock assets and subscriptions are excluded unless listed.",
  "Features or revisions outside the agreed scope may need a separate estimate.",
  "Client content, approvals and feedback affect the schedule.",
];
