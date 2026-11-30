export interface NavLink {
  label: string;
  href: string;
}

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  gradient: string;
}

export interface ThreadNode {
  id: "claim" | "evidence" | "reasoning" | "conclusion";
  title: string;
  summary: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  /** Change this single value to update [ORG_NAME] across the entire site and emails. */
  orgName: "Language Lab",
  shortName: "Language Lab Companion",
  tagline: "Developing universities from within.",
  location: "Kigali, Rwanda",
  trustLine: "Starting with final-year students at the University of Rwanda",
  contactEmail: "hello@languagelab.rw",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://languagelab.rw",

  seo: {
    title: "Language Lab — Learn to argue. Learn to write. Own your thesis.",
    description:
      "A mission-led education organisation in Rwanda walking alongside university students as they learn to argue, use evidence, cite correctly, and defend their own thesis.",
  },

  socials: [
    {
      name: "Instagram",
      href: "https://instagram.com/languagelabrw",
      handle: "@languagelabrw",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/languagelabrw",
      handle: "Language Lab",
    },
  ],

  navLinks: [
    { label: "Why", href: "#why" },
    { label: "Approach", href: "#approach" },
    { label: "Apply", href: "#apply" },
    { label: "Team", href: "#team" },
    { label: "FAQ", href: "#faq" },
  ] satisfies NavLink[],

  hero: {
    headlineBefore: "Learn to argue. Learn to write.",
    headlineEmphasis: "Own",
    headlineAfter: "your thesis.",
    subheadline:
      "We walk alongside university students while they write, teaching the thinking behind the paper rather than writing it for them.",
    primaryCta: "Apply to the first cohort",
    secondaryCta: "See how it works",
  },

  theGap: {
    eyebrow: "Why we exist",
    statement: "Many students submit to finish, not to understand—because writing is rarely taught as thinking.",
    cards: [
      {
        label: "The hidden curriculum",
        title: "Structure is rarely taught aloud",
        description:
          "Students are graded on academic argument, yet expected to pick up how a thesis holds together on their own.",
      },
      {
        label: "Confidence at the defence",
        title: "Defending what you truly built",
        description:
          "When you understand why each source and paragraph is there, standing in front of a panel feels completely different.",
      },
      {
        label: "From notes to a thread",
        title: "Clarity takes practice, not magic",
        description:
          "Good academic writing is a craft anyone can learn when someone sits beside them and asks the right questions.",
      },
    ],
    quote: {
      text: "The professor said it, but I didn't know it was this.",
      attribution: "A graduate student, after her first session",
    },
  },

  howItWorks: {
    eyebrow: "Our approach",
    headlineBefore: "Follow",
    headlineEmphasis: "the thread",
    headlineAfter: "from first claim to final defence.",
    intro:
      "Every strong thesis is a single, unbroken line of thought. We help you build and test each link.",
    nodes: [
      {
        id: "claim",
        title: "Claim",
        summary: "State a clear, specific position you can actually test and stand behind.",
      },
      {
        id: "evidence",
        title: "Evidence",
        summary: "Choose credible sources, read them closely, and cite them accurately.",
      },
      {
        id: "reasoning",
        title: "Reasoning",
        summary: "Show how your evidence supports your claim—in your own words and logic.",
      },
      {
        id: "conclusion",
        title: "Conclusion",
        summary: "Bring the argument home with clarity, limits, and confidence for your defence.",
      },
    ] satisfies ThreadNode[],
    steps: [
      {
        step: "01",
        title: "Apply",
        description: "Tell us where you are in your thesis and what feels hardest right now.",
      },
      {
        step: "02",
        title: "Join your cohort",
        description: "Meet weekly with companions and peers who are writing alongside you.",
      },
      {
        step: "03",
        title: "Write and defend with confidence",
        description: "Build a paper you understand line by line—and can defend as your own.",
      },
    ],
  },

  whatWeDo: {
    eyebrow: "Honest boundaries",
    headlineBefore: "A companion, not a",
    headlineEmphasis: "shortcut.",
    doTitle: "What we do",
    doItems: [
      "Build clear argument structure from outline to conclusion",
      "Teach correct use of evidence and citation (such as APA)",
      "Stay alongside you during the real work of drafting and revising",
      "Build thinking and writing skills that outlast one paper",
    ],
    dontTitle: "What we don’t",
    dontItems: [
      "Ghost-write or produce paragraphs for you to paste in",
      "Rewrite your thesis behind closed doors",
      "Do the reading, analysis, or thinking for you",
    ],
    aiNoteTitle: "How we handle AI",
    aiNote:
      "We teach students to think and write for themselves. Your voice, your reasoning, and your integrity stay yours.",
  },

  learningModes: {
    eyebrow: "How we meet",
    headlineBefore: "Two ways to",
    headlineEmphasis: "learn",
    headlineAfter: "with us.",
    subtitle: "Consistent weekly rhythm designed around your university schedule.",
    modes: [
      {
        badge: "Online",
        title: "Remote support",
        cadence: "One day a week",
        description:
          "Structured live sessions and feedback from wherever you study, focused on your current chapter and argument.",
        scheduleNote: "Exact days announced to your cohort.",
      },
      {
        badge: "In person",
        title: "Face-to-face support",
        cadence: "One day a week",
        description:
          "Sit-down working sessions with companions and fellow writers to untangle ideas, map structure, and practice defending your claims.",
        scheduleNote: "Exact days announced to your cohort.",
      },
    ],
  },

  apply: {
    eyebrow: "First cohort",
    headlineBefore: "Ready to",
    headlineEmphasis: "own",
    headlineAfter: "your thesis?",
    subtitle:
      "Apply in a few minutes. Tell us what you are working on and where you want support most.",
    helpOptions: [
      { value: "building-an-argument", label: "Building an argument" },
      { value: "using-evidence", label: "Using evidence" },
      { value: "citing-sources", label: "Citing sources" },
      { value: "structuring-chapters", label: "Structuring chapters" },
      { value: "other", label: "Other" },
    ],
  },

  team: {
    eyebrow: "Who we are",
    headlineBefore: "Built by people who",
    headlineEmphasis: "care",
    headlineAfter: "about the craft.",
    subline: "A young, passionate team, building this together.",
    members: [
      {
        name: "Bienvenue",
        initials: "BI",
        role: "Co-founder & Writing Companion",
        gradient: "from-[#3DBA8A] to-[#0085A8]",
      },
      {
        name: "Morgane",
        initials: "MO",
        role: "Co-founder & Learning Design",
        gradient: "from-[#00A88F] to-[#0070C0]",
      },
      {
        name: "Beni",
        initials: "BE",
        role: "Academic Companion",
        gradient: "from-[#3DBA8A] to-[#00A88F]",
      },
      {
        name: "Divine",
        initials: "DI",
        role: "Student Community & Outreach",
        gradient: "from-[#0085A8] to-[#0070C0]",
      },
      {
        name: "Jean Pierre",
        initials: "JP",
        role: "Research & Citation Companion",
        gradient: "from-[#00A88F] to-[#0085A8]",
      },
      {
        name: "Dorcas",
        initials: "DO",
        role: "Cohort Operations",
        gradient: "from-[#3DBA8A] to-[#0070C0]",
      },
    ] satisfies TeamMember[],
  },

  partners: {
    eyebrow: "Partners & funders",
    statement:
      "Working with universities, educators and funders who believe writing is thinking.",
    cta: "Partner with us",
  },

  faq: {
    eyebrow: "Questions",
    headlineBefore: "Honest",
    headlineEmphasis: "answers.",
    items: [
      {
        id: "who-can-apply",
        question: "Who can apply?",
        answer:
          "University students working on a thesis or final-year research paper, starting with final-year students at the University of Rwanda. If you are at another university and want to join, you are still welcome to apply and we will share updates.",
      },
      {
        id: "is-it-free",
        question: "Is it free?",
        answer:
          "Details shared with applicants. We are committed to keeping support accessible for students.",
      },
      {
        id: "write-thesis",
        question: "Do you write the thesis for us?",
        answer:
          "No. Never. We walk beside you while you write—helping you sharpen your claim, evaluate evidence, cite properly, and structure your chapters so the work and the defence are genuinely yours.",
      },
      {
        id: "how-many-students",
        question: "How many students are in a cohort?",
        answer:
          "Details shared with applicants. Cohorts are kept small enough that every student receives real, attentive feedback on their writing.",
      },
      {
        id: "remote-or-in-person",
        question: "Is it remote or in person?",
        answer:
          "Both. We offer remote support one day a week and face-to-face support one day a week. Exact days are announced to your cohort.",
      },
      {
        id: "how-accepted",
        question: "How do I know if I’m accepted?",
        answer:
          "Details shared with applicants. Once you submit your application, you will receive a confirmation email and our team will follow up directly with next steps.",
      },
    ] satisfies FaqItem[],
  },
} as const;
