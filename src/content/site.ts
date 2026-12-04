export type Language = "da" | "en";

export type FooterPart =
  | string
  | {
      text: string;
      href: string;
    };

export type SiteContent = {
  meta: {
    title: string;
    description: string;
  };
  name: string;
  email: string;
  emailLabel: string;
  mailto: string;
  githubUrl: string;
  githubLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
  skip: string;
  languageLabel: string;
  navigationLabel: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    cta: string;
  };
  situations: {
    id: string;
    label: string;
    items: {
      verb: string;
      object: string;
      body: string;
    }[];
  };
  introduction: {
    id: string;
    label: string;
    body: string;
    engagement: string;
  };
  credentials: {
    id: string;
    label: string;
    items: {
      title: string;
      subtitle: string;
      body: string;
    }[];
    certification: string;
  };
  demo: {
    label: string;
    title: string;
    body: string;
    citation: string;
    cta: string;
    href: string;
  };
  contact: {
    id: string;
    label: string;
    title: string;
    lead: string;
    follow: string;
  };
  footer: {
    parts: FooterPart[];
  };
  navigation: {
    href: string;
    label: string;
  }[];
};

const shared = {
  name: "Alex Berger Consulting",
  email: "alex@berger.dk",
  mailto: "mailto:alex@berger.dk",
  githubUrl: "https://github.com/alexpberger",
  githubLabel: "github.com/alexpberger",
  linkedinUrl: "https://www.linkedin.com/in/alex-philip-berger-57a86948/",
  linkedinLabel: "LinkedIn",
  certification:
    "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
  demoHref: "https://demo.alexbergerconsulting.dk",
  cvr: {
    text: "CVR 43 54 95 37",
    href: "https://datacvr.virk.dk/enhed/virksomhed/43549537",
  },
} as const;

export const content: Record<Language, SiteContent> = {
  da: {
    meta: {
      title: "Alex Berger Consulting | AI til sagsbehandling og backoffice",
      description:
        "AI, der overtager tungt, manuelt vidensarbejde, så det kan spores og stoles på. Uafhængig konsulent til sagsbehandling og backoffice i danske mellemstore virksomheder.",
    },
    name: shared.name,
    email: shared.email,
    emailLabel: "E-mail",
    mailto: shared.mailto,
    githubUrl: shared.githubUrl,
    githubLabel: shared.githubLabel,
    linkedinUrl: shared.linkedinUrl,
    linkedinLabel: shared.linkedinLabel,
    skip: "Spring til indhold",
    languageLabel: "Sprog",
    navigationLabel: "Sektioner",
    hero: {
      eyebrow: "Selvstændig Data & AI-konsulent",
      title:
        "AI, der overtager tungt, manuelt vidensarbejde, så det kan spores og stoles på.",
      lead: "Jeg hjælper mellemstore virksomheder med sagsbehandling og backoffice. Når fagfolk bruger for meget tid på at finde, sortere og vurdere information, bygger jeg løsninger, der overtager det arbejde, og sætter dem i produktion.",
      cta: "Kontakt mig",
    },
    situations: {
      id: "work",
      label: "Sådan fungerer det",
      items: [
        {
          verb: "Forstå",
          object: "sagen",
          body: "Læs information på tværs af dokumenter, sagsakter og systemer, og træk det væsentlige ud med en kilde til hvert fund.",
        },
        {
          verb: "Vurdér",
          object: "og anbefal",
          body: "Sammenhold med regler, politikker og tidligere sager, og giv en begrundet anbefaling, som en person kan efterprøve og stå inde for.",
        },
        {
          verb: "Udfør",
          object: "i dine systemer",
          body: "Agenter udfører de næste skridt i de systemer, du allerede bruger, med et menneske i loopet, hvor det betyder noget.",
        },
      ],
    },
    introduction: {
      id: "about",
      label: "Om",
      body: "Jeg er Alex Berger, selvstændig Data & AI-konsulent med mere end 10 års erfaring på tværs af rådgivning, bank, den offentlige sektor og teknologi. Jeg kombinerer konsulenterfaring, produkttænkning og hands\u2011on softwareudvikling. Teknisk arbejder jeg med agentic AI, RAG og MCP. Mit arbejde spænder fra kontrollerede arbejdsgange med LLM-trin til agenter, der arbejder selvstændigt frem mod et defineret resultat. Med AI\u2011assisteret udvikling går det hurtigt at nå en overbevisende prototype. Det svære er den sidste strækning: arkitektur, pålidelighed, evaluering, sikkerhed, governance og adoption. Det er dér, jeg lægger min opmærksomhed, så løsningen når i produktion, skaber reel værdi og bliver ved med at virke.",
      engagement:
        "Jeg kan levere et konkret udviklingsprojekt, arbejde som løbende Data & AI-partner eller bidrage med teknisk ekspertise til et eksisterende team.",
    },
    credentials: {
      id: "experience",
      label: "Erfaring",
      items: [
        {
          title: "Vurderingsstyrelsen",
          subtitle: "Danske ejendomsvurderinger",
          body: "Som selvstændig konsulent leverede jeg Data & AI-løsninger til UFST og Vurderingsstyrelsen. Jeg byggede og vedligeholdt software, dataflows og analyser til brug i driften. Senere blev jeg ansat som chefkonsulent i styrelsen.",
        },
        {
          title: "BearingPoint",
          subtitle: "Rådgivning inden for generativ og agentic AI",
          body: "Rådgav kunder om Data & AI-strategi, løsningsdesign og end\u2011to\u2011end-leverance og byggede production\u2011grade AI-løsninger, der omfatter generativ AI, agentiske systemer, API'er, cloud-integration og applikationsudvikling.",
        },
        {
          title: "Nykredit",
          subtitle: "Fra udvikler til Product Owner",
          body: "Trænede og idriftsatte modeller, der klassificerer dokumenter, udtrækker information og tjekker dokumenter op mod krav, og satte fart på sagsbehandling gennem sikre API'er. Ledte senere Advanced Analytics-teamet som Product Owner.",
        },
      ],
      certification: shared.certification,
    },
    demo: {
      label: "Demo",
      title: "Et konkret eksempel",
      body: "En AI-applikation, der undersøger en fiktiv låneansøgning på tværs af spredte dokumenter og henviser til sine kilder.",
      citation: "og henviser til sine kilder.",
      cta: "Udforsk demoen",
      href: shared.demoHref,
    },
    contact: {
      id: "contact",
      label: "Kontakt",
      title: "Lad os tale sammen",
      lead: "Har du sagsbehandling eller backoffice, der tager for meget tid fra kvalificerede medarbejdere? Skriv til",
      follow: ", eller find mig på",
    },
    footer: {
      parts: [
        "© 2026 Alex Berger Consulting",
        shared.cvr,
        "København, Danmark",
      ],
    },
    navigation: [
      { href: "#work", label: "Sådan fungerer det" },
      { href: "#about", label: "Om" },
      { href: "#experience", label: "Erfaring" },
      { href: "#contact", label: "Kontakt" },
    ],
  },
  en: {
    meta: {
      title:
        "Alex Berger Consulting — AI for case handling and back-office work",
      description:
        "AI that takes over heavy, manual knowledge work, so it can be traced and trusted. Independent consultant for case handling and back-office work in Danish mid-sized companies.",
    },
    name: shared.name,
    email: shared.email,
    emailLabel: "Email",
    mailto: shared.mailto,
    githubUrl: shared.githubUrl,
    githubLabel: shared.githubLabel,
    linkedinUrl: shared.linkedinUrl,
    linkedinLabel: shared.linkedinLabel,
    skip: "Skip to content",
    languageLabel: "Language",
    navigationLabel: "Sections",
    hero: {
      eyebrow: "Independent Data & AI consultant",
      title:
        "AI that takes over heavy, manual knowledge work, so it can be traced and trusted.",
      lead: "I help mid\u2011sized Danish companies with case handling and back\u2011office work. When skilled people spend too much time finding, sorting and assessing information, I build solutions that take on that work and put them into production.",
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
      body: "I'm Alex Berger, an independent Data & AI consultant with 10+ years of experience across consulting, banking, the public sector and technology. I combine consulting experience, product thinking and hands\u2011on software engineering. Technically, I work with agentic AI, RAG and MCP. My work ranges from controlled workflows with LLM steps to agents that work independently towards a defined outcome. With AI\u2011assisted development, getting to a convincing prototype is fast. The hard part is the last stretch: architecture, reliability, evaluation, security, governance and adoption. That is where I put my attention, so the solution reaches production, creates real value and keeps working.",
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
      certification: shared.certification,
    },
    demo: {
      label: "Demo",
      title: "A practical example",
      body: "An AI application that investigates a fictional loan application across scattered documents, citing its sources.",
      citation: "citing its sources.",
      cta: "Explore the demo",
      href: shared.demoHref,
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
        shared.cvr,
        "Copenhagen, Denmark",
      ],
    },
    navigation: [
      { href: "#work", label: "How it works" },
      { href: "#about", label: "About" },
      { href: "#experience", label: "Experience" },
      { href: "#contact", label: "Contact" },
    ],
  },
};
