export const site = {
  name: "Alex Berger Consulting",
  email: "alex@berger.dk",
  mailto: "mailto:alex@berger.dk",
  githubUrl: "https://github.com/alexpberger",
  githubLabel: "github.com/alexpberger",
  linkedinUrl: "https://www.linkedin.com/in/alex-philip-berger-57a86948/",
  linkedinLabel: "LinkedIn",
  hero: {
    eyebrow: "Independent Data & AI consultant",
    title: "AI that takes over heavy, manual knowledge work, so it can be traced and trusted.",
    lead: "I help mid\u2011sized companies with case handling and back\u2011office work. When skilled people spend too much time finding, sorting and assessing information, I build solutions that take on that work and put them into production.",
    cta: "Get in touch",
  },
  situations: {
    id: "work",
    label: "How it works",
    items: [
      {
        verb: "Understand",
        object: "the case",
        body: "Read information across documents, case files and systems, and pull out what matters, with a source for every finding.",
      },
      {
        verb: "Assess",
        object: "and recommend",
        body: "Check against rules, policies and earlier cases, and give a reasoned recommendation that a person can verify and stand behind.",
      },
      {
        verb: "Act",
        object: "in your systems",
        body: "Agents carry out the next steps in the systems you already use, with a human in the loop wherever it matters.",
      },
    ],
  },
  introduction: {
    id: "about",
    label: "About",
    body: "I'm Alex Berger, an independent Data & AI consultant with 10+ years of experience across consulting, banking, the public sector and technology. I combine consulting experience, product thinking and hands\u2011on software engineering. Technically, I work with agentic AI, RAG and MCP. My work ranges from controlled workflows with LLM steps to agents that work independently towards a defined outcome. With AI\u2011assisted development, getting to a convincing prototype is fast. The hard part is the last stretch: architecture, reliability, evaluation, security, governance and adoption. That is where I put my attention, so the solution reaches production, creates real value, and keeps working.",
    engagement:
      "I can deliver a specific development project, work as an ongoing Data & AI partner, or bring technical expertise to an existing team.",
  },
  credentials: {
    id: "experience",
    label: "Experience",
    items: [
      {
        title: "Vurderingsstyrelsen",
        subtitle: "Danish property assessments",
        body: "As an independent consultant, delivered Data & AI work for UFST and Vurderingsstyrelsen, building and maintaining production software, data workflows and analytics, and later joined Vurderingsstyrelsen as Chefkonsulent.",
      },
      {
        title: "BearingPoint",
        subtitle: "Generative and agentic AI consulting",
        body: "Advised clients on Data & AI strategy, solution design and end\u2011to\u2011end delivery, and built production\u2011grade AI solutions spanning generative AI, agentic systems, APIs, cloud integration and application development.",
      },
      {
        title: "Nykredit",
        subtitle: "From developer to Product Owner",
        body: "Trained and deployed models that classify documents, extract information and check documents against requirements, speeding up case handling through secure APIs. Later led the Advanced Analytics team as Product Owner.",
      },
    ],
    certification:
      "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
  },
  demo: {
    label: "Demo",
    title: "A practical example",
    body: "An AI application that investigates a fictional loan application across scattered documents, citing its sources.",
    cta: "Explore the demo",
    href: "https://demo.alexbergerconsulting.dk",
  },
  contact: {
    id: "contact",
    label: "Contact",
    title: "Let's talk",
    lead: "Do you have case handling or back\u2011office work that takes too much skilled time? Get in touch at",
    follow: ", or connect with me on",
  },
  footer: {
    parts: [
      "© 2026 Alex Berger Consulting",
      {
        text: "CVR 43 54 95 37",
        href: "https://datacvr.virk.dk/enhed/virksomhed/43549537",
      },
      "Copenhagen, Denmark",
    ],
  },
  navigation: [
    { href: "#work", label: "How it works" },
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ],
} as const;
